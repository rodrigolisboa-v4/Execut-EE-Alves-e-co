#!/usr/bin/env bash
# build_drive_release.sh — Empacota uma release pra subir no Google Drive.
#
# Uso:
#   bash scripts/build_drive_release.sh           # gera dist/v4-estruturacao-ia-YYYY-MM-DD/
#   bash scripts/build_drive_release.sh --zip     # gera também o .zip
#
# O que faz:
#   1. Copia o repo atual (sem .git, .credentials, clientes, caches) pra dist/
#   2. Escreve VERSION.txt na pasta com data UTC + hash curto do HEAD
#   3. Opcionalmente zipa pra subir no Drive
#
# O que o operador da V4 faz com a pasta:
#   1. Sobe o ZIP no Drive da V4
#   2. Galera baixa, descompacta, e aplica com /synch-hub <caminho-da-pasta>

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

DATE=$(date -u +%Y-%m-%d)
RELEASE_NAME="v4-estruturacao-ia-${DATE}"
DIST_DIR="${REPO_ROOT}/dist"
RELEASE_DIR="${DIST_DIR}/${RELEASE_NAME}"

GIT_HASH=""
if command -v git >/dev/null 2>&1 && [ -d "${REPO_ROOT}/.git" ]; then
  GIT_HASH=$(git rev-parse --short HEAD 2>/dev/null || echo "")
fi
TIMESTAMP=$(date -u +%Y-%m-%dT%H:%M:%SZ)

# Limpa pasta de release anterior se existir
if [ -d "${RELEASE_DIR}" ]; then
  echo "🧹 Removendo release anterior: ${RELEASE_DIR}"
  rm -rf "${RELEASE_DIR}"
fi
mkdir -p "${RELEASE_DIR}"

echo "📦 Empacotando release: ${RELEASE_NAME}"
echo "    origem: ${REPO_ROOT}"
echo "    destino: ${RELEASE_DIR}"
echo ""

# Excludes — paths que NUNCA vão pra release
# Nota: --exclude é relativo à origem do rsync
rsync -a \
  --exclude='.git/' \
  --exclude='.credentials/' \
  --exclude='clientes/*/' \
  --exclude='clientes/*' \
  --exclude='.vercel/' \
  --exclude='.gstack/' \
  --exclude='.DS_Store' \
  --exclude='dist/' \
  --exclude='node_modules/' \
  --exclude='*.tmp' \
  --exclude='.dashboard/' \
  --exclude='dashboard-geral.html' \
  --exclude='__pycache__/' \
  --exclude='*.pyc' \
  "${REPO_ROOT}/" "${RELEASE_DIR}/"

# Mantém clientes/.gitkeep (se existir) pra a estrutura aparecer
if [ -f "${REPO_ROOT}/clientes/.gitkeep" ]; then
  mkdir -p "${RELEASE_DIR}/clientes"
  cp "${REPO_ROOT}/clientes/.gitkeep" "${RELEASE_DIR}/clientes/.gitkeep"
fi

# Escreve VERSION.txt na release
{
  echo "release: ${DATE}"
  echo "timestamp: ${TIMESTAMP}"
  if [ -n "${GIT_HASH}" ]; then
    echo "commit: ${GIT_HASH}"
  fi
  echo "build_host: $(hostname 2>/dev/null || echo unknown)"
} > "${RELEASE_DIR}/VERSION.txt"

# Sanity check — garantir que paths sensíveis não vazaram
SENSITIVE_LEAKS=0
for sensitive in ".credentials" ".git/HEAD" ".vercel"; do
  if [ -e "${RELEASE_DIR}/${sensitive}" ]; then
    echo "❌ ALERTA: '${sensitive}' vazou pra release! Aborta."
    SENSITIVE_LEAKS=$((SENSITIVE_LEAKS+1))
  fi
done

if [ -d "${RELEASE_DIR}/clientes" ]; then
  CLIENT_FILES=$(find "${RELEASE_DIR}/clientes" -type f ! -name '.gitkeep' 2>/dev/null | wc -l | tr -d ' ')
  if [ "${CLIENT_FILES}" != "0" ]; then
    echo "❌ ALERTA: ${CLIENT_FILES} arquivo(s) de cliente vazou pra release!"
    SENSITIVE_LEAKS=$((SENSITIVE_LEAKS+1))
  fi
fi

if [ "${SENSITIVE_LEAKS}" != "0" ]; then
  echo ""
  echo "Sync abortado por segurança. Investigue ${RELEASE_DIR} antes de subir no Drive."
  exit 1
fi

# Tamanho da release
SIZE=$(du -sh "${RELEASE_DIR}" 2>/dev/null | cut -f1)

echo "✅ Release pronta:"
echo "    ${RELEASE_DIR}"
echo "    tamanho: ${SIZE}"
echo "    versão: ${DATE} ${GIT_HASH:+(${GIT_HASH})}"
echo ""

# ZIP opcional
if [ "${1:-}" = "--zip" ]; then
  ZIP_PATH="${DIST_DIR}/${RELEASE_NAME}.zip"
  echo "🗜️  Zipando..."
  cd "${DIST_DIR}"
  if [ -f "${ZIP_PATH}" ]; then
    rm "${ZIP_PATH}"
  fi
  zip -r -q "${ZIP_PATH}" "${RELEASE_NAME}/"
  ZIP_SIZE=$(du -sh "${ZIP_PATH}" 2>/dev/null | cut -f1)
  echo "✅ ZIP pronto:"
  echo "    ${ZIP_PATH}"
  echo "    tamanho: ${ZIP_SIZE}"
  echo ""
fi

echo "📤 Próximos passos:"
echo "    1. Subir ${RELEASE_NAME}.zip (ou a pasta) no Drive da V4"
echo "    2. Avisar a galera que tem versão nova"
echo "    3. Operador roda: /synch-hub <caminho-da-pasta-descompactada>"
