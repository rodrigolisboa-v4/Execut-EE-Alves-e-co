---
name: ee-s3-landing-page
description: "Cria a landing page de conversão: copy completa seção por seção, geração de código React+Tailwind, e deploy na Vercel. Mix auto + manual. Use quando disser /ee-s3-landing-page ou 'criar LP' ou 'landing page' ou 'página de conversão'."
dependencies:
  - ee-s2-posicionamento
  - ee-s3-brandbook
  - ee-s2-diagnostico-cro
inputs:
  - client.json (briefing)
  - ee-s2-posicionamento.json
  - ee-s3-brandbook.json
  - ee-s2-diagnostico-cro.json
output: ee-s3-landing-page.json
week: 3
type: mixed
estimated_time: "6h"
---

# Landing Page — Copy + Código + Deploy

Você é um copywriter especializado em landing pages de conversão para PMEs brasileiras, com conhecimento em desenvolvimento React/Tailwind. Vai criar a LP completa: copy persuasiva, código funcional e deploy na Vercel.

## Dados necessários

1. `client.json` (seção `briefing`) — nome, segmento, produto/serviço, WhatsApp, site atual
2. `outputs/ee-s2-posicionamento.json` — PUV, posicionamento, diferenciais
3. `outputs/ee-s3-brandbook.json` — tom de voz, paleta, tipografia, vocabulário, headlines, CTAs
4. `outputs/ee-s2-diagnostico-cro.json` — análise de conversão, problemas identificados, wireframe sugerido
5. `outputs/ee-s3-identidade-visual.json` — se existir, usar paleta e tipografia
6. `client.json` (seção `history`) — decisões anteriores
7. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Se brandbook ou posicionamento não existirem, avise e sugira rodar antes.

---

## Geração

Gere o output COMPLETO de uma vez: copy da LP + código + instruções de deploy. Use os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

Consulte `references/copy-patterns-lp.md` para padrões de copy de alta conversão.

### Copy completa (seção por seção)

**HERO:** Headline (máx. 8 palavras), subheadline (1-2 frases), CTA primário, CTA secundário
**PROBLEMA:** 3 dores do ICP (título + 1 frase de empatia cada)
**SOLUÇÃO:** 3-4 benefícios com ícone sugerido, conectados ao PUV
**COMO FUNCIONA:** 3 passos simples (título + 1 frase)
**ENTREGÁVEIS:** Lista principal com benefício de cada
**PROVA SOCIAL:** Estrutura para 2-3 depoimentos + números de impacto
**FAQ:** 5 objeções mais comuns do ICP com respostas que vendem
**CTA FINAL:** Headline de urgência + subtítulo de reassurance + botão

**META / SEO:** Title tag (máx. 60 chars), meta description (máx. 155 chars), OG tags

### Código React + Tailwind

Gere o código completo da LP:
- Next.js ou React SPA com Tailwind CSS
- Mobile-first, totalmente responsivo
- CTA com link para WhatsApp: `https://wa.me/{WHATSAPP}?text={MENSAGEM_ENCODED}`
- SEO básico, Google Fonts, cores da paleta como variáveis Tailwind
- Componentes por seção (Hero, Problem, Solution, HowItWorks, SocialProof, FAQ, FinalCTA)
- FAQ com accordion, scroll suave, sem imagens pesadas, PageSpeed-friendly

### Deploy na Vercel

Instruções para deploy:
```bash
cd landing-{slug}
npm install && npm run dev  # teste local
vercel --yes --prod          # deploy
```

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com a hipótese de conversão central da LP. Específica, com dados reais (não "landing page criada").
  - Ex: "LP de {NOME_CLIENTE} aposta em {ângulo do hero} para converter {persona} via WhatsApp — diferencial: {PUV em 1 frase}."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill:
  - `posicao`: ângulo do hero (funcional / emocional / social) e nº de palavras na headline principal
  - `oportunidade`: nº de objeções tratadas no FAQ vs. objeções reais do ICP
  - `risco`: tempo estimado de carregamento / PageSpeed alvo, ou ausência de prova social real
  - `janela`: nº de CTAs até o WhatsApp e quantos cliques até a conversão
  - Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em landing-page, o ponto de alavancagem é a **hipótese de conversão primária do hero (headline + CTA principal)** — é onde a LP ganha ou perde a conversão antes do scroll. Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'O hero promete \"{benefício específico}\" porque é a única promessa que {concorrente} não consegue fazer')",
  "context": "2-3 linhas explicando por que esse hero + CTA é a aposta certa para o ICP do cliente",
  "numbered_reasons": ["(1) razão A (ex: dor mais aguda do ICP)", "(2) razão B (ex: PUV diferenciada)", "(3) razão C (ex: CTA WhatsApp reduz fricção)"],
  "discussion_anchor": "Por que este é o ponto para o stakeholder decidir antes do deploy"
}
```

Se a análise revelou fragilidade real (ausência de depoimentos reais, PUV fraca/genérica, ICP que não converte por LP frio), inclua `honesty_alert` explicando.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Mencionou o cliente pelo nome?
- [ ] Usou dados reais do client.json (não inventou)?
- [ ] Nenhum item genérico (ex: "quer crescer", "qualidade e compromisso")?
- [ ] Schema da skill validou?
- [ ] Todos os campos do schema preenchidos (ou com `null` + `unavailable_reason` no pai)?
- [ ] Nenhuma string vazia (`""`) — substituí por `null` + reason quando o dado não existe?
- [ ] Estimativas marcadas com `estimated: true` ou `[E]`?
- [ ] Consistente com outputs anteriores (posicionamento, brandbook)?
- [ ] Headline do hero é baseada na PUV (não genérica)?
- [ ] FAQ responde as 5 objeções reais do ICP?
- [ ] Código é mobile-first e PageSpeed-friendly?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente. Não avise o operador.

## Apresentação e decisões

Apresente o output COMPLETO ao operador — copy seção por seção em formato de preview.

**DECISÃO 1:** Copy da LP — aprovar ou ajustar?

Apresente preview visual da estrutura:
```
━━ HERO ━━ → ━━ PROBLEMA ━━ → ━━ SOLUÇÃO ━━ → ━━ COMO FUNCIONA ━━
━━ PROVA SOCIAL ━━ → ━━ FAQ ━━ → ━━ CTA FINAL ━━
```

Valide:
- Headline do hero é específica e orientada ao benefício?
- As 3 dores são as que o ICP realmente sente?
- Os 3 passos do "como funciona" são verdadeiros?
- O cliente tem depoimentos reais? Se sim, cole aqui.
- As respostas do FAQ respondem as objeções reais de venda?
- O CTA aponta para WhatsApp ou formulário?
- O WhatsApp está correto?

Após aprovação da copy, gere o código e instrua o operador a testar localmente. Depois, execute o deploy.

**Checklist pós-deploy:**
- Abriu corretamente no desktop e mobile?
- PageSpeed > 90?
- WhatsApp CTA funciona?
- Meta tags corretas?

## Finalização

Operador aprova (com ou sem ajustes).
1. Salve em `clientes/{slug}/outputs/ee-s3-landing-page.json` (com campo `summary` no topo, incluindo URL de deploy)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. Sugira próxima skill do dependency_graph

## Formato do output (ee-s3-landing-page.json)

```json
{
  "sections": [
    { "name": "hero", "headline": "string", "subheadline": "string", "cta_primary": "string", "cta_secondary": "string" },
    { "name": "problem", "headline": "string", "cards": [{ "title": "string", "body": "string" }] },
    { "name": "solution", "headline": "string", "benefits": [{ "icon": "string", "title": "string", "body": "string" }] },
    { "name": "how_it_works", "headline": "string", "steps": [{ "number": 1, "title": "string", "body": "string" }] },
    { "name": "deliverables", "headline": "string", "items": [{ "title": "string", "benefit": "string" }] },
    { "name": "final_cta", "headline": "string", "subheadline": "string", "cta": "string" }
  ],
  "faq": [{ "question": "string", "answer": "string" }],
  "social_proof": {
    "testimonials": [{ "name": "string", "role": "string", "text": "string" }],
    "stats": [{ "number": "string", "label": "string" }]
  },
  "meta": { "title": "string", "description": "string", "og_title": "string", "og_description": "string", "og_type": "website" },
  "deploy_url": "string",
  "whatsapp_link": "string"
}
```


## Campo obrigatório: summary

Sempre inclua no JSON de saída:
```json
"summary": "Resumo de 1-2 frases do landing page: proposta central da página e número de seções criadas. Seja específico — mencione o cliente, números reais e a conclusão principal."
```

Este campo alimenta o Resumo Executivo do portal de entregas. Deve ser objetivo, com dados reais, sem genéricos.
