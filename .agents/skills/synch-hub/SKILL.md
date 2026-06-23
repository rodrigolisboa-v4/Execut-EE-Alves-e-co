---
name: synch-hub
description: Sincroniza a workspace local com uma pasta de release nova baixada do Google Drive. Faz rsync local→local copiando skills, agents, scripts e templates novos da pasta de release para a workspace ativa, preservando AUTOMATICAMENTE clientes em andamento, credenciais e settings locais. Use SEMPRE que o operador disser "/synch-hub", "sincronizar", "atualizar sistema", "atualizar skills", "puxar versão nova", "trazer novidades", "baixei a versão nova", ou perguntar como aplicar uma release nova baixada do Drive. O operador passa o caminho da pasta nova como argumento (ex: "/synch-hub ~/Downloads/v4-estruturacao-ia-2026-05-15"). Se não passar, peça.
---

# synch-hub — Atualizar a workspace com uma release nova do Drive

Aplica uma release nova (pasta baixada do Drive e descompactada) em cima da workspace ativa, copiando só os arquivos de infra (skills, agents, scripts, templates, root configs) e **nunca** tocando dados do operador (`clientes/`, `.credentials/`, settings locais).

## Princípio

**Trabalho do cliente é sagrado, infra é compartilhada.**

O sync é **local→local** (não usa git, não conecta na internet). O operador baixa uma pasta versionada do Google Drive (ex: `v4-estruturacao-ia-2026-05-15.zip`), descompacta em algum lugar, e me passa o caminho. Eu aplico só o que é "infra V4" e preservo tudo que é "trabalho do operador".

## Input

O operador deve passar o caminho da pasta de release como argumento. Exemplos válidos:

- `/synch-hub ~/Downloads/v4-estruturacao-ia-2026-05-15`
- `/synch-hub /Users/joao/Downloads/v4-estruturacao-ia-2026-05-15/`
- `/synch-hub ~/v4-release-nova`

Se o operador não passar argumento, pergunte:
> "Qual é o caminho da pasta nova que você baixou do Drive? (ex: `~/Downloads/v4-estruturacao-ia-2026-05-15`)"

Aceite resposta com ou sem `~`, com ou sem barra final, com ou sem aspas. Resolva para caminho absoluto antes de validar.

## Fluxo

### 1. Validar a pasta de release

Verifique que o caminho existe e contém os marcadores de uma release válida:

```bash
RELEASE_DIR="<caminho-passado-pelo-operador>"
WORKSPACE_DIR="$(pwd)"  # workspace ativa = diretório onde o agente foi aberto

# Existe?
[ -d "$RELEASE_DIR" ] || abortar "Pasta não encontrada: $RELEASE_DIR"

# Tem os arquivos esperados?
for marker in ".claude/skills" "scripts" "shared-templates" "AGENTS.md" "README.md"; do
  [ -e "$RELEASE_DIR/$marker" ] || abortar "Estrutura inválida: falta '$marker' em $RELEASE_DIR"
done

# Não é a própria workspace? (sanity check — sync circular destrói tudo)
[ "$(cd "$RELEASE_DIR" && pwd)" = "$WORKSPACE_DIR" ] && abortar "A pasta de release é a própria workspace. Aborta."
```

Se faltar qualquer arquivo, encerre com mensagem clara e instruções:
> "A pasta `$RELEASE_DIR` não parece ser uma release válida — falta `<arquivo>`. Confira que você descompactou o ZIP do Drive completo. Se o ZIP gerou uma pasta intermediária, talvez o caminho correto seja `$RELEASE_DIR/v4-estruturacao-ia-...`."

### 2. Comparar versões

Leia `VERSION.txt` dos dois lados:

```bash
LOCAL_VERSION=$(cat "$WORKSPACE_DIR/VERSION.txt" 2>/dev/null || echo "desconhecida")
NEW_VERSION=$(cat "$RELEASE_DIR/VERSION.txt" 2>/dev/null || echo "desconhecida")
```

Se a versão local **for igual** à da release, alerte e peça confirmação:
> "Já está na versão `$LOCAL_VERSION`. Quer aplicar mesmo assim? (sim/não)"

Se a versão local for `desconhecida` (workspace antiga, pré-VERSION.txt) ou diferente, prossiga para o próximo passo.

### 3. Mostrar diff de skills

Diff a lista de skills entre os dois lados:

```bash
diff -rq "$WORKSPACE_DIR/.claude/skills/" "$RELEASE_DIR/.claude/skills/" | head -50
```

Categorize a saída em:
- **Skills novas** (existem só na release): `Only in $RELEASE_DIR/.claude/skills/: <nome>`
- **Skills removidas** (existem só local): `Only in $WORKSPACE_DIR/.claude/skills/: <nome>`
- **Skills modificadas:** `Files ... differ`

Apresente um resumo curto:

```
Versão local:    2026-04-25 (a8f3d12)
Versão nova:     2026-05-15 (b9c4e22)

📦 Mudanças que vão chegar:
   • 2 skills novas: ee-s3-blog, ee-s3-newsletter
   • 5 skills atualizadas: ee-s1-persona-icp, ee-s2-posicionamento, ...
   • 1 skill removida: ee-s2-old-foo
   • 3 scripts atualizados, 2 templates atualizados

🛡️ NÃO vai mexer em:
   • clientes/  (todos os seus clientes em andamento)
   • .credentials/  (suas credenciais V4MOS)
   • .claude/settings.local.json  (suas configs locais)

Aplicar? (sim/não/mostrar mais detalhes)
```

### 4. Confirmar com o operador

Aguarde o operador responder. Opções:
- **sim / s / aplicar** → vai pro passo 5
- **não / n / cancelar** → encerra sem fazer nada
- **mostrar mais / detalhes / diff** → mostra `diff -rq` completo + diffs de SKILL.md modificados, depois pergunta de novo

### 5. Aplicar o sync

Use `rsync -a --delete` em CADA caminho da whitelist, individualmente. Operação por diretório (não na raiz inteira) garante que `clientes/` e `.credentials/` jamais sejam tocados, mesmo se o caminho de release estiver errado.

```bash
# Diretórios de infra — sincronizar com --delete (espelho exato)
for dir in ".claude/skills" ".claude/agents" ".agents/skills" "scripts" "shared-templates"; do
  if [ -d "$RELEASE_DIR/$dir" ]; then
    mkdir -p "$WORKSPACE_DIR/$dir"
    rsync -a --delete "$RELEASE_DIR/$dir/" "$WORKSPACE_DIR/$dir/"
    echo "✓ sincronizado: $dir"
  fi
done

# Arquivos da raiz — copiar individualmente (sem --delete pra não apagar arquivos do operador)
for file in "AGENTS.md" "CLAUDE.md" "README.md" "dependency_graph.json" "vercel.json" "VERSION.txt" ".gitignore"; do
  if [ -f "$RELEASE_DIR/$file" ]; then
    cp "$RELEASE_DIR/$file" "$WORKSPACE_DIR/$file"
    echo "✓ atualizado: $file"
  fi
done
```

**Whitelist explícita (o que SINCRONIZAR):**
- `.claude/skills/`
- `.claude/agents/`
- `.agents/skills/` (mirror)
- `scripts/`
- `shared-templates/`
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `dependency_graph.json`, `vercel.json`, `VERSION.txt`, `.gitignore`

**Blacklist (NUNCA tocar — mesmo que estejam na release):**
- `clientes/` — trabalho ativo do operador
- `.credentials/` — credenciais V4MOS
- `.claude/settings.local.json` — configs específicas da máquina
- `.vercel/` — deploys locais
- `.gstack/`, `.DS_Store` — caches de sistema
- `dist/` — pastas de build do próprio operador
- Qualquer arquivo na raiz que não esteja na whitelist

### 6. Reportar resultado

Mostre ao operador:

```
✅ Sync concluído.

Versão antes:  2026-04-25
Versão agora:  2026-05-15

Skills novas disponíveis:
  • ee-s3-blog — Criação de posts de blog (rode /ee-s3-blog para usar)
  • ee-s3-newsletter — Newsletter mensal automatizada

Skills atualizadas: 5 (use normalmente, mudanças aplicadas)

Skills removidas: ee-s2-old-foo (foi consolidada em ee-s2-posicionamento)

Seu trabalho com clientes está intacto. Pode rodar /ee-continuar para retomar.
```

Para identificar skills novas/atualizadas/removidas, use o output de `diff -rq` capturado no passo 3.

## Casos especiais

### Caminho passou no Drive não foi descompactado

Se `$RELEASE_DIR` termina em `.zip`, oriente:
> "Você passou o ZIP, não a pasta descompactada. Descompacta primeiro: `cd ~/Downloads && unzip v4-estruturacao-ia-...zip`. Depois roda `/synch-hub ~/Downloads/v4-estruturacao-ia-...` (sem o .zip)."

### Pasta de release não tem VERSION.txt

Se `$RELEASE_DIR/VERSION.txt` não existe, alerte:
> "A pasta de release não tem `VERSION.txt`. Pode ser uma release muito antiga ou pasta incorreta. Continuar mesmo assim? (sim/não)"

Se sim, prossiga sem mostrar comparação de versão.

### Workspace tem arquivos novos em paths de infra (operador customizou skills locais)

Como `rsync --delete` espelha o lado da release, **arquivos que o operador adicionou em `.claude/skills/` LOCAL (que não existem na release) seriam APAGADOS**.

Antes de aplicar, detecte:

```bash
# Skills locais que NÃO existem na release
diff -rq "$WORKSPACE_DIR/.claude/skills/" "$RELEASE_DIR/.claude/skills/" 2>/dev/null \
  | grep "^Only in $WORKSPACE_DIR" \
  | grep -v "Only in.*: \." \
  | head -10
```

Se encontrar, ALERTE antes de aplicar:
> "Detectei skills/arquivos LOCAIS que não estão na release: `<lista>`. Se eu aplicar o sync, esses arquivos serão APAGADOS (porque o sync é espelho). Quer:
> 1. Aplicar mesmo assim (apaga as customizações locais)
> 2. Cancelar e fazer backup primeiro
> 3. Mover seus arquivos pra fora de `.claude/skills/` antes (ex: pasta pessoal)"

Default conservador: pergunte, não decida.

### Operador rodou /synch-hub mas a pasta da release tem clientes ou credentials

Mesmo se a pasta de release vier com `clientes/` ou `.credentials/` (não deveria, mas pode acontecer se quem empacotou esqueceu de excluir), a whitelist garante que nada disso é copiado. Mas avise no relatório final:
> "⚠️ Notei que a pasta de release continha `clientes/` ou `.credentials/`. Nada foi copiado dessas pastas (estão na blacklist). Avise o pessoal V4 que empacotou — provavelmente esqueceram de filtrar. Veja `scripts/build_drive_release.sh`."

## Checklist mental antes de encerrar

- [ ] Operador sabe qual versão estava antes e qual está agora
- [ ] Operador sabe quais skills são novas / mudaram / sumiram
- [ ] `clientes/`, `.credentials/`, `.claude/settings.local.json` confirmadamente intactos
- [ ] `VERSION.txt` agora reflete a release nova
- [ ] Se houve customização local, operador foi avisado antes do `rsync --delete`
