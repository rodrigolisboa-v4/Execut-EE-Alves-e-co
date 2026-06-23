# V4 Estruturação IA

Sistema de **estruturação estratégica com IA** para operadores V4. Você é um analista, abre o terminal, conversa em português com um agente, e ele te ajuda a entregar diagnósticos, posicionamento, brandbook, landing page, scripts de SDR e tudo o que vem na esteira de estruturação para clientes PMEs.

Não é plugin, não é SaaS. É um repositório que você clona, abre num agente de IA da sua preferência (Claude Code, Codex, Cursor, etc.), e segue uma conversa guiada.

---

## 🧠 Como funciona — em 60 segundos

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   1. VOCÊ abre o agente de IA dentro da pasta do repo           │
│      (claude / codex / cursor / aider — tanto faz)              │
│                                                                 │
│              │  "Vou começar a Padaria da Esquina"              │
│              ▼                                                  │
│   2. AGENTE descobre as SKILLS (~30 procedimentos guiados)      │
│      e as REGRAS GERAIS em AGENTS.md                            │
│                                                                 │
│              │  propõe próximo passo                            │
│              ▼                                                  │
│   3. SKILL roda (ex: ee-s1-persona-icp):                        │
│        • lê o que já existe do cliente                          │
│        • puxa dados V4MOS quando precisa                        │
│        • conversa com você em CHECKPOINTS                       │
│        • gera output JSON estruturado                           │
│                                                                 │
│              │  você valida ou pede ajuste                      │
│              ▼                                                  │
│   4. ENTREGÁVEL é renderizado automaticamente:                  │
│        • portal HTML (deploy Vercel)                            │
│        • Google Sheets (copy, forecast)                         │
│        • Markdown (scripts SDR)                                 │
│                                                                 │
│              │                                                  │
│              ▼                                                  │
│   5. /ee-continuar mostra panorama de TODOS os clientes         │
│      e propõe o próximo passo da próxima semana                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

A "mágica" é dividir o trabalho de estruturar um cliente em **4-5 semanas com ~22 skills**, onde cada skill é um passo guiado com checkpoints. Você nunca começa do zero — sempre lê o que já foi feito.

---

## 📁 Anatomia de um cliente

Cada cliente vira uma pasta em `clientes/`:

```
clientes/padaria-da-esquina/
├── client.json                  ← FONTE DE VERDADE
│                                  (estado, briefing, conectores V4MOS)
│
├── base-de-conhecimento/        ← docs brutos que VOCÊ alimenta
│   ├── 2026-04-08-reuniao-kickoff.md       (via /ee-adicionar-base)
│   └── 2026-04-15-transcricao-vendedor.md
│
├── outputs/                     ← entregáveis em JSON estruturado
│   ├── ee-s1-persona-icp.json
│   ├── ee-s1-swot.json
│   ├── ee-s2-pesquisa-mercado.json
│   └── ...
│
└── portal.html                  ← portal final, auto-renderizado
                                   a partir dos outputs/
```

**Regra de ouro:** o `client.json` é a única fonte de verdade. Tudo o que importa fica lá. `base-de-conhecimento/` é input bruto. `outputs/` é a expressão estruturada de cada skill. `portal.html` é o que o stakeholder lê.

---

## ⚙️ Setup (uma vez por máquina)

### 1. Pré-requisitos

Você precisa de **um agente de IA via CLI** + alguns utilitários de sistema:

| O quê | Como verificar | Como instalar |
|---|---|---|
| **Um agente IA (escolha um):** | | |
| ↳ Claude Code | `claude --version` | https://docs.claude.com/en/docs/claude-code |
| ↳ Codex CLI (OpenAI) | `codex --version` | https://github.com/openai/codex-cli |
| ↳ Cursor / Aider / Copilot CLI | conforme docs | docs do agente |
| `jq` | `jq --version` | `brew install jq` |
| `rsync` | `rsync --version` | Mac/Linux: já vem · Windows: WSL ou Git Bash |
| `vercel` (deploy LP) | `vercel --version` | `npm install -g vercel` |
| `gog` (Google Sheets) | `gog --version` | `npm install -g @nicecode/gog` |

### 2. Baixar o sistema

O sistema é distribuído por uma pasta no Google Drive da V4. Cada release tem uma pasta com data: `v4-estruturacao-ia-YYYY-MM-DD.zip`.

1. Acesse o Drive da V4 e baixe o **último ZIP** disponível.
2. Descompacte em algum lugar acessível, ex: `~/estruturacao-ia/`.
3. Abra o terminal nessa pasta:

```bash
cd ~/estruturacao-ia
```

> 💡 **Sem GitHub, sem `git clone`.** O sistema vive numa pasta. Atualizações novas chegam como novas pastas no Drive — você baixa, descompacta, e roda `/synch-hub` apontando pra pasta nova (a skill faz o merge preservando seus dados).

### 3. Abrir o agente — dentro da pasta baixada

```bash
claude          # Claude Code
# ou
codex           # Codex CLI
# ou
cursor .        # Cursor
```

O agente descobre as skills e os subagentes automaticamente. Não precisa instalar plugin, marketplace, ou rodar setup adicional.

> 💡 **Por que tem `.claude/` E `.agents/` ?**
> Os dois diretórios são **mirrors idênticos** com as mesmas skills. Cada agente CLI procura num lugar diferente: Claude Code lê de `.claude/skills/`, outros agentes podem ler de `.agents/skills/`. Mantemos os dois sincronizados pra você não se preocupar com qual ferramenta está usando.

### 4. Onboarding

Dentro do agente, diga:

```
/ee-onboarding
```

Cria a estrutura `clientes/`, `.credentials/` e te explica o resto.

### 5. Verificar

Digite `/` no agente e veja as skills `ee-*` no autocomplete. Se não aparecer, confirme que está rodando o agente **dentro** do diretório clonado.

---

## 🎯 Uso diário

```bash
cd ~/estruturacao-ia
claude   # ou codex, cursor, ...
> /ee-continuar
```

`/ee-continuar` é seu hub: mostra todos os clientes ativos, em qual semana cada um está, qual a próxima skill recomendada, e quantos docs novos foram adicionados à base desde a última vez.

---

## 🔄 Atualizar o sistema

Quando sair release nova no Drive (você recebe aviso por Slack/email):

1. **Baixar** o ZIP novo do Drive (ex: `v4-estruturacao-ia-2026-05-15.zip`)
2. **Descompactar** num lugar separado da workspace ativa, ex: `~/Downloads/v4-estruturacao-ia-2026-05-15/`
3. **Abrir o agente** dentro da workspace ATUAL (não na pasta nova) e rodar:

```
> /synch-hub ~/Downloads/v4-estruturacao-ia-2026-05-15
```

A skill compara as duas pastas, mostra o que mudou (skills novas, atualizadas, removidas), pede confirmação, e copia SOMENTE os arquivos de infra (skills, agents, scripts, templates) — **nunca** toca em `clientes/`, `.credentials/` ou settings locais.

```
🛡️ NÃO vai mexer em:
   • clientes/  (todos os seus clientes em andamento)
   • .credentials/  (suas credenciais V4MOS)
   • .claude/settings.local.json  (suas configs locais)
```

Após o sync, pode jogar fora a pasta antiga descompactada — ela já cumpriu o papel.

---

## 📊 Fluxo de uma estruturação completa

```
                  ┌────────────────────────┐
                  │   /ee-novo-cliente     │
                  │   briefing + V4MOS     │
                  └───────────┬────────────┘
                              │
                              ▼
              ╔═══════════════════════════════╗
              ║   SEMANA 1 — Diagnóstico      ║
              ║   maturidade · persona-icp    ║
              ║   swot · auditoria-comm       ║
              ╚═══════════════╤═══════════════╝
                              │   ◀── /ee-revisao-semanal
                              ▼       (checkpoint opcional)
              ╔═══════════════════════════════╗
              ║   SEMANA 2 — Pesquisa e       ║
              ║   Posicionamento              ║
              ║   mercado · posicionamento    ║
              ║   mídia · criativos · CRO ·   ║
              ║   instagram-orgânico          ║
              ╚═══════════════╤═══════════════╝
                              │   ◀── /ee-revisao-semanal
                              ▼
              ╔═══════════════════════════════╗
              ║   SEMANA 3 — Produção         ║
              ║   identidade · brandbook ·    ║
              ║   landing · copy · criativos  ║
              ║   crm · forecast · gmb        ║
              ╚═══════════════╤═══════════════╝
                              │   ◀── /ee-revisao-semanal
                              ▼
                   ┌────────────────────┐
                   │  Tem módulo de     │
                   │  vendas (s4-s5)?   │
                   └─┬──────────────┬───┘
                  sim│              │não
                     ▼              │
       ╔══════════════════════════╗ │
       ║  SEMANAS 4-5 — Vendas    ║ │
       ║  diagnostico-comercial · ║ │
       ║  cliente-oculto ·        ║ │
       ║  scripts-sdr · sdr-ia    ║ │
       ╚════════════╤═════════════╝ │
                    │               │
                    └───────┬───────┘
                            ▼
                  ┌────────────────────┐
                  │   Portal final     │
                  │   entregue         │
                  └────────────────────┘
```

E **dentro de cada skill**, o loop é sempre o mesmo:

```
        ┌─────────────────────────────┐
        │ 1. Skill lê:                │
        │    • client.json (estado)   │
        │    • base-de-conhecimento/  │
        │    • outputs anteriores     │
        │    • V4MOS API (se precisa) │
        └────────────┬────────────────┘
                     │
                     ▼
        ┌─────────────────────────────┐
        │ 2. Skill gera proposta      │
        │    (JSON + visualização)    │
        └────────────┬────────────────┘
                     │
                     ▼
        ┌─────────────────────────────┐
        │ 3. CHECKPOINT               │
        │    "tá bom assim?"          │
        │    → operador valida        │
        │    → ou pede ajuste         │
        └────────────┬────────────────┘
                     │
                     ▼
        ┌─────────────────────────────┐
        │ 4. Salva output JSON        │
        │    + atualiza client.json   │
        │    + renderiza portal.html  │
        └─────────────────────────────┘
```

---

## 📚 Catálogo de skills

> Convenção: **`/skill`** é skill operacional (você invoca com slash), `skill` sem barra é skill estratégica (roda automaticamente quando o agente entende o contexto, ou você chama pelo nome). Tempos são estimativa pra um cliente médio.

---

### 🛠️ Operacionais — não geram entregável de cliente

Essas skills cuidam do sistema em si: setup, navegação, alimentação da base de conhecimento, manutenção.

- **`/ee-onboarding`** — Setup inicial da workspace. Cria os diretórios `clientes/`, `.credentials/`, valida pré-requisitos e explica o sistema ao operador.
  *Rode uma vez por máquina, no primeiro uso.*

- **`/ee-novo-cliente`** — Cadastra um cliente novo: cria a pasta `clientes/{slug}/`, busca dados na V4MOS API (workspace, MarketingProfile, conectores), e faz briefing complementar interativo (10-15 perguntas pra cobrir o que a API não dá).
  *⏱ 30-45 min · Output: `client.json` populado*

- **`/ee-continuar`** — Hub de navegação. Mostra panorama de TODOS os clientes ativos (semana atual, % de skills completas, última decisão registrada, docs novos na base de conhecimento) e propõe a próxima skill com dependências satisfeitas.
  *Comando do dia-a-dia — abre, vê o status, decide o que fazer.*

- **`/ee-adicionar-base`** — Adiciona conteúdo bruto à base de conhecimento do cliente. Você cola transcrição de reunião, email, documento, anotações soltas — a skill organiza em markdown estruturado e extrai metadata. **Esse conteúdo passa a ser fonte primária pra TODAS as skills estratégicas dali em diante.**
  *⏱ 5 min · Output: `clientes/{slug}/base-de-conhecimento/{data}-{tipo}.md`*

- **`/ee-revisao-semanal`** — Checkpoint de qualidade que roda no fim de cada semana. Lê todos os outputs da semana, mapeia evolução estratégica (briefing → diagnóstico → decisão), detecta divergências factuais e gaps narrativos, propõe ajustes pontuais. Após aprovação, regenera portal e consolidado.
  *⏱ 20-40 min · Output: `ee-revisao-semanal.json` + portal atualizado*

- **`/ee-duvida`** — Pergunta livre em linguagem natural sobre o sistema. "Como funciona X", "pra que serve Y", "qual a diferença entre Z e W". Consulta CLAUDE.md, AGENTS.md, SKILL.md específicos e responde direto.
  *Útil quando esquecer onde está alguma coisa.*

- **`/synch-hub <caminho>`** — Aplica uma release nova baixada do Drive na workspace ativa. Você passa o caminho da pasta nova (ex: `/synch-hub ~/Downloads/v4-estruturacao-ia-2026-05-15`), a skill compara versões, mostra diff de skills, pede confirmação, e faz rsync local→local SOMENTE em `.claude/`, `.agents/`, `scripts/`, `shared-templates/` e arquivos de root. **Nunca** toca em `clientes/`, `.credentials/` ou settings locais.
  *⏱ 1-2 min · Sem internet, sem git — funciona offline.*

---

### 📖 Semana 1 — Diagnóstico (4 skills · ~3h)

Entende quem é o cliente, qual o estado atual, quais são as dores. Essa semana é fundação — se erra aqui, todo o resto erra.

- **`ee-s1-diagnostico-maturidade`** — Avalia a maturidade digital do cliente em pilares (presença, mídia, conversão, CRM, dados) com base em dados V4MOS connectors + briefing. Gera score por pilar, resumo executivo e 3 prioridades de evolução.
  *⏱ 30-45 min · Pré-requisito: nenhum · Output: portal HTML*

- **`ee-s1-persona-icp`** — Cria o ICP (Ideal Customer Profile) e a Persona usando o framework Jobs-to-be-Done. Define dores específicas, jornada de compra (5-6 estágios), willingness-to-pay, biblioteca de objeções e canais. **Skill RAIZ** — alimenta posicionamento, copy, criativos, brandbook, SDR.
  *⏱ 45-60 min · Pré-requisito: nenhum · Output: portal HTML*

- **`ee-s1-swot`** — Matriz SWOT cruzando diagnóstico + briefing + concorrência. Não é genérica: cada item da matriz é específico, com evidência e ação.
  *⏱ 30-45 min · Pré-requisito: `ee-s1-diagnostico-maturidade` · Output: portal HTML*

- **`ee-s1-auditoria-comunicacao`** — Audita os pontos de contato digitais do cliente (site, Instagram, anúncios, GMB, WhatsApp) usando capacidade multimodal (analisa screenshots automaticamente). Gera matriz de gaps com quick wins.
  *⏱ 45-75 min · Pré-requisito: `ee-s1-persona-icp` · Output: portal HTML*

---

### 🔍 Semana 2 — Pesquisa e Posicionamento (6 skills · ~13h)

Entende o mercado, posiciona o cliente nele, e diagnostica os 4 cantos da operação digital (mídia, criativo, conversão, orgânico).

- **`ee-s2-pesquisa-mercado`** — Pesquisa de mercado completa: TAM/SAM/SOM com base de cálculo, análise de 5-8 concorrentes, tendências do setor, JTBD do mercado e diferenciais REAIS (não aspiracionais).
  *⏱ 3h · Output: portal HTML*

- **`ee-s2-posicionamento`** — Canvas de posicionamento estratégico: PUV (Proposta Única de Valor), 4Ps, território de marca e taglines candidatas. **A skill mais importante da Semana 2** — tudo da Semana 3 (brandbook, LP, copy, criativos) nasce daqui.
  *⏱ 2.5h · Pré-requisito: `ee-s2-pesquisa-mercado` · Output: portal HTML*

- **`ee-s2-diagnostico-midia`** — Diagnóstico da mídia paga com dados REAIS do V4MOS (MediaInvestment): métricas atuais vs benchmarks do setor, top 3 problemas e plano de ação 30 dias.
  *⏱ 3h · Pré-requisito: V4MOS connectors com Google/Meta Ads · Output: portal HTML*

- **`ee-s2-diagnostico-criativos`** — Análise multimodal dos criativos atuais: matriz de avaliação, padrões identificados, comparação com concorrentes e briefing de produção pra próxima leva.
  *⏱ 2h · Output: portal HTML*

- **`ee-s2-diagnostico-cro`** — Análise técnica de CRO (Conversion Rate Optimization) da landing page atual: auditoria de copy, hipóteses de teste priorizadas, wireframe da LP melhorada.
  *⏱ 2.5h · Output: portal HTML + wireframe*

- **`ee-s2-diagnostico-organico-ig`** — Diagnóstico de Instagram orgânico do cliente vs 2 concorrentes nos últimos 90 dias. Usa Instagram Graph API + business_discovery pra puxar métricas reais. Gera plano editorial.
  *⏱ 45 min · Pré-requisito: handle do cliente no briefing · Output: portal HTML*

---

### 🎨 Semana 3 — Produção e Implementação (8 skills · ~28h)

Produz os ativos: identidade visual, brandbook, landing page, copy de anúncios, criativos, CRM, forecast e GMB. É a semana mais pesada.

- **`ee-s3-identidade-visual`** — Conceito estratégico de identidade visual: paleta de cores, tipografia, diretrizes de forma, prompts de logo pra Midjourney. Semi-manual: você gera os logos no Midjourney com os prompts.
  *⏱ 6h · Output: portal HTML + prompts Midjourney*

- **`ee-s3-brandbook`** — Brandbook completo: propósito, identidade verbal, narrativa da marca e banco de copy reusável. Totalmente automatizado.
  *⏱ 4h · Pré-requisito: posicionamento · Output: portal HTML*

- **`ee-s3-landing-page`** — Landing page de conversão: copy seção por seção, código React+Tailwind gerado, deploy automático na Vercel. Mix auto + manual (você revisa o copy e decide se gera o código).
  *⏱ 6h · Output: LP deployada na Vercel + código no repo*

- **`ee-s3-copy-anuncios`** — Gera 30+ variações de copy de anúncios por funil (topo/meio/fundo) e plataforma (Meta + Google). Output exportado pra Google Sheets via GOG CLI, pronto pra subir nas plataformas.
  *⏱ 2h · Output: Google Sheets compartilhável*

- **`ee-s3-criativos-anuncios`** — Briefing criativo pra próxima leva de anúncios: 5 variações com hooks diferentes, prompts pra Midjourney/Ideogram, organização do pack. Você gera as imagens externamente.
  *⏱ 4h · Output: portal HTML + prompts*

- **`ee-s3-crm-setup`** — Configura o CRM Kommo: pipeline customizado, réguas de boas-vindas e nutrição, teste com lead fictício. Semi-manual: você executa as configurações no Kommo guiado pela skill.
  *⏱ 4h · Output: Kommo configurado + relatório*

- **`ee-s3-forecast-midia`** — Forecast de mídia de 3 meses: modelagem financeira, distribuição por plataforma/funil, cronograma de execução, alertas. Output em Google Sheets.
  *⏱ 2h · Output: Google Sheets*

- **`ee-s3-gmb-otimizacao`** — Otimiza o perfil Google Meu Negócio: descrição SEO, categorias, serviços listados, posts iniciais e Q&As. Foco em SEO local.
  *⏱ 45-60 min · Pré-requisito: `ee-s1-persona-icp` · Output: portal HTML + checklist GMB*

---

### 💼 Semanas 4-5 — Vendas e SDR (4 skills · ~10h, módulo opcional)

Só roda se o cliente contratou o módulo de vendas. Diagnostica o funil comercial, simula um cliente oculto, e configura o SDR IA no Patagon integrado ao Kommo.

- **`ee-s4-diagnostico-comercial`** — Diagnóstico do funil de vendas: taxas atuais vs benchmarks do setor, mapa de objeções, critérios de qualificação 1-5 estrelas e SLA por score.
  *⏱ 2h · Output: portal HTML*

- **`ee-s4-cliente-oculto`** — Simulação de cliente oculto: cria perfil de comprador fictício (com base no ICP), você executa no canal real (WhatsApp/site/loja), a IA analisa a conversa transcrita e gera relatório com nota 0-10 + pontos de fricção.
  *⏱ 1.5h · Output: portal HTML + relatório*

- **`ee-s5-scripts-sdr`** — Scripts completos do SDR IA pra WhatsApp: boas-vindas, qualificação com scoring, fluxo por score, tratamento das objeções principais, follow-up. Pronto pra subir no Patagon.
  *⏱ 3h · Pré-requisito: `ee-s4-diagnostico-comercial` · Output: scripts em Markdown*

- **`ee-s5-sdr-ia-config`** — Configura o SDR IA no Patagon + integração Kommo: setup do agente, field mapping, alertas pro vendedor, teste com 5 leads simulados.
  *⏱ 4h · Pré-requisito: `ee-s5-scripts-sdr` · Output: SDR IA no ar + relatório de teste*

---

## 🗂️ Estrutura do repositório

```
v4-estruturacao-marketplace-news/
│
├── .claude/skills/             ← skills (descobertas pelo Claude Code)
├── .claude/agents/             ← subagentes (Claude Code)
├── .agents/skills/             ← MIRROR idêntico (outros agentes CLI)
│
├── scripts/                    ← V4MOS fetch, render portal, validações
├── shared-templates/           ← portal.html, base.html, PADRAO-OUTPUT.md
│
├── clientes/                   ← dados de cada cliente (criado no /ee-onboarding)
│   └── {slug}/                   • client.json
│                                 • base-de-conhecimento/
│                                 • outputs/
│                                 • portal.html
│
├── .credentials/               ← credenciais V4MOS (gitignored)
│
├── docs/                       ← documentação histórica + landings
│
├── AGENTS.md                   ← INSTRUÇÕES DO AGENTE
│                                 (cross-tool — padrão agents.md)
├── CLAUDE.md                   ← imports AGENTS.md + notas Claude-específicas
├── dependency_graph.json       ← grafo de dependência entre skills
├── VERSION.txt                 ← versão da release (data + commit hash)
└── README.md                   ← você está aqui
```

---

## 🧰 Compatibilidade entre agentes

**`AGENTS.md`** na raiz segue o [padrão agents.md](https://agents.md/) — funciona automaticamente em:

- ✅ Claude Code
- ✅ Codex CLI (OpenAI)
- ✅ Cursor
- ✅ GitHub Copilot CLI
- ✅ Aider
- ✅ qualquer agente compatível com o padrão

**Skills** (formato `SKILL.md` com frontmatter YAML) são suportadas nativamente por **Claude Code** e **Codex CLI**. Para agentes que não suportam o formato, os SKILL.md ainda funcionam como referência de procedimento — o `AGENTS.md` orienta o agente a consultá-los quando necessário.

---

## ❓ Perguntas comuns

**É um plugin? Tem que rodar `/plugin install`?**
Não. Não é plugin nem marketplace — é uma pasta. Você baixa do Drive, descompacta, abre o agente, pronto.

**Funciona se eu não usar Claude?**
Sim. Codex, Cursor, Aider e outros leem o `AGENTS.md` e os `SKILL.md` graças ao padrão agents.md.

**Onde ficam meus dados de cliente?**
Em `clientes/{slug}/`. São SEUS — ficam só na sua máquina, não saem dali.

**Como adiciono uma reunião que tive com o cliente?**
`/ee-adicionar-base` — você cola o conteúdo, ele organiza em markdown, e TODAS as skills passam a ler aquele material como fonte primária.

**Como pego a versão mais nova do sistema?**
1. Baixa o ZIP novo do Drive · 2. Descompacta · 3. Roda `/synch-hub <caminho-da-pasta-nova>`. A skill protege seus clientes e credenciais automaticamente.

**Tô perdido, por onde começo?**
`/ee-duvida` — pergunta ali em linguagem natural.

**Quero reportar um bug ou sugerir melhoria.**
Avisa o pessoal V4 que mantém o sistema diretamente (Slack, etc.) — o canal de feedback agora é informal, não há mais issue tracker no GitHub.
