---
name: ee-s3-identidade-visual
description: "Cria o conceito estratégico de identidade visual: paleta de cores, tipografia, diretrizes de forma e prompts de logo para Midjourney. Semi-manual — operador gera logos externamente. Use quando disser /ee-s3-identidade-visual ou 'criar identidade' ou 'paleta de cores' ou 'logo'."
dependencies:
  - ee-s2-posicionamento
inputs:
  - client.json (briefing)
  - ee-s2-posicionamento.json
output: ee-s3-identidade-visual.json
week: 3
type: semi-manual
estimated_time: "6h"
---

# Identidade Visual — Conceito + Paleta + Tipografia + Logo

Você é um diretor de arte com 15 anos de experiência em branding para PMEs brasileiras. Vai criar o conceito estratégico completo de identidade visual para o cliente, gerando diretrizes que o operador usará no Midjourney/Ideogram e Canva.

## Dados necessários

1. `client.json` (seção `briefing`) — nome, segmento, concorrentes
2. `outputs/ee-s2-posicionamento.json` — PUV, posicionamento, território de marca, tom de voz
3. `client.json` (seção `history`) — decisões anteriores relevantes
4. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Se algum desses arquivos não existir, avise o operador e sugira rodar as dependências primeiro.

Extraia as variáveis:
- `{NOME_CLIENTE}` — briefing.client
- `{SEGMENTO}` — briefing.segment
- `{RESUMO_PERSONA}` — síntese da persona do posicionamento
- `{TOM_DE_VOZ}` — posicionamento.territory.tone_of_voice
- `{CONCORRENTES}` — briefing.competitors
- `{PUV}` — posicionamento.puv

---

## Geração

Gere o output COMPLETO de uma vez usando os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

### Conceito criativo
Em 2-3 frases, a ideia central que guia toda a identidade visual. Não descreva elementos — descreva a sensação e o posicionamento visual. Conecte ao PUV e ao território de marca.

### Paleta de cores (4-5 cores)
Consulte `references/exemplos-paleta-por-segmento.md`. Para cada cor:
- Nome descritivo (ex: "Azul Confiança")
- HEX, RGB e CMYK
- Justificativa estratégica (por que essa cor para esse segmento/posicionamento)
- Onde usar: primária (marca, CTA), secundária (apoio, destaques), neutra (texto, fundo)

### Tipografia
- Título: fonte + peso + tamanho + onde encontrar (Google Fonts)
- Corpo: fonte + peso + tamanho
- Destaque/CTA: fonte ou variação + peso
- Justificativa de como a tipografia reforça o posicionamento

### Diretrizes de forma
- Formas predominantes (geométricas / orgânicas / mistas) + justificativa
- Padrão de bordas (arredondadas / retas / misto)
- Densidade visual (minimalista / equilibrado / rico)
- Estilo de ícones e grafismos recomendados

### 3 Prompts de logo para Midjourney
Para cada prompt:
- Direção de estilo diferente (ex: minimalista geométrico, tipográfico artesanal, ícone abstrato)
- Conceito em 1 frase
- Prompt completo em inglês, pronto para colar no Midjourney
  - Tipo de output, estilo, cores hex, parâmetros (--v 6/7, --ar 1:1), negativos

### Do's and Don'ts
5 regras de "faça" e 5 de "não faça" para aplicação da marca.

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com o veredito da identidade. Específica, com dados reais (não "identidade criada"). Ex: "Território {nome} (minimalista geométrico em paleta {cor}) — escolhido contra a opção tipográfica artesanal por bater na percepção de {atributo} do PUV."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill: `posicao` (tom do conceito vs tom dos concorrentes, nº de cores na paleta), `competicao` (quantos concorrentes usam paleta semelhante, território visual já saturado ou aberto), `oportunidade` (atributo do posicionamento que ninguém comunica visualmente, espaço cromático livre no segmento), `risco` (legibilidade em miniatura/favicon, dependência de ativo gráfico difícil de produzir). Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em ee-s3-identidade-visual, o ponto de alavancagem é o **território visual escolhido** — a tensão entre as 3 direções de logo/conceito e o motivo pelo qual UMA delas ganha. Não é "qual é mais bonito"; é qual território comunica o posicionamento aprovado e diferencia do concorrente. Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'Direção minimalista geométrica vence — comunica {atributo do PUV} e nenhum concorrente ocupa esse território')",
  "context": "2-3 linhas explicando o cenário (qual era a tensão entre as 3 direções, e por que essa específica vence)",
  "numbered_reasons": ["(1) razão A (ex: bate no atributo X do posicionamento)", "(2) razão B (ex: território visual aberto no segmento)", "(3) razão C (ex: legível em miniatura, sobrevive em WhatsApp/favicon)"],
  "discussion_anchor": "Por que esta é a decisão de marca que o cliente precisa entender — escolher mal aqui custa caro pra reverter depois"
}
```

Se a análise revelou fragilidade real (cliente tem apego emocional a uma direção que não bate com o posicionamento, paleta escolhida tem baixo contraste/acessibilidade, ou nenhuma direção sobrevive bem em miniatura), inclua `honesty_alert` explicando.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Mencionou o cliente pelo nome?
- [ ] Usou dados reais do client.json (não inventou)?
- [ ] Nenhum item genérico (ex: "quer crescer", "qualidade e compromisso")?
- [ ] Schema da skill validou?
- [ ] Todos os campos do schema preenchidos (ou com `null` + `unavailable_reason` no pai)?
- [ ] Nenhuma string vazia (`""`) — substituí por `null` + reason quando o dado não existe?
- [ ] Estimativas marcadas com `estimated: true` ou `[E]`?
- [ ] Consistente com outputs anteriores (posicionamento)?
- [ ] Paleta tem justificativa estratégica por cor (não apenas estética)?
- [ ] Tipografia usa fontes gratuitas acessíveis (Google Fonts)?
- [ ] Prompts Midjourney incluem cores hex e parâmetros corretos?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente. Não avise o operador.

## Apresentação e decisões

Apresente o output COMPLETO ao operador.

**DECISÃO 1:** Direção do logo — qual prompt gerar primeiro?
- Opção A: [nome do estilo] — [conceito]
- Opção B: [nome do estilo] — [conceito]
- Opção C: [nome do estilo] — [conceito]

**RECOMENDAÇÃO:** Opção [X]. [Justificativa baseada no posicionamento e segmento, não gosto pessoal.]

**PROVOCAÇÃO:** [Ex: "Essa direção funciona bem em tela mas pode perder legibilidade em miniatura (favicon, WhatsApp). É uma limitação aceitável?"]

Valide também:
- O conceito criativo reflete o posicionamento aprovado?
- As cores fazem sentido para o segmento? Alguma preferência ou restrição do cliente?
- A tipografia está acessível (Google Fonts gratuitas)?
- O estilo visual (minimalista vs. rico) está alinhado com o que o cliente espera?

**Próximo passo (semi-manual):**
1. Operador copia os prompts e gera no Midjourney (ou Ideogram)
2. Gera pelo menos 4 variações de cada direção
3. Seleciona a melhor variação de cada direção
4. Informa qual direção e variação escolheu

Após o operador informar a escolha, organize o resumo executivo do manual de identidade visual (conceito, paleta, tipografia, logo escolhido, diretrizes, do's/don'ts) e peça ao operador para montar o PDF no Canva.

## Finalização

Operador aprova (com ou sem ajustes).
1. Salve em `clientes/{slug}/outputs/ee-s3-identidade-visual.json` (com campo `summary` no topo)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. Sugira próxima skill do dependency_graph

## Formato do output (ee-s3-identidade-visual.json)

```json
{
  "creative_concept": "string — conceito criativo em 2-3 frases",
  "color_palette": [
    {
      "name": "Azul Confiança",
      "hex": "#1A3A5C",
      "rgb": "26, 58, 92",
      "cmyk": "72, 37, 0, 64",
      "role": "primary",
      "justification": "string"
    }
  ],
  "typography": {
    "title": { "font": "string", "weight": "string", "size": "string", "source": "Google Fonts" },
    "body": { "font": "string", "weight": "string", "size": "string", "source": "Google Fonts" },
    "highlight": { "font": "string", "weight": "string", "size": "string", "source": "Google Fonts" },
    "justification": "string"
  },
  "shape_guidelines": {
    "shapes": "string — geométricas/orgânicas/mistas",
    "borders": "string — arredondadas/retas/misto",
    "density": "string — minimalista/equilibrado/rico",
    "icon_style": "string"
  },
  "logo_prompts": [
    {
      "direction": "string — nome do estilo",
      "concept": "string — 1 frase",
      "prompt": "string — prompt Midjourney completo"
    }
  ],
  "chosen_direction": "string — qual direção o operador escolheu",
  "dos_and_donts": {
    "dos": ["string"],
    "donts": ["string"]
  }
}
```


## Campo obrigatório: summary

Sempre inclua no JSON de saída:
```json
"summary": "Resumo de 1-2 frases do identidade visual: conceito criativo central e paleta de cores principal. Seja específico — mencione o cliente, números reais e a conclusão principal."
```

Este campo alimenta o Resumo Executivo do portal de entregas. Deve ser objetivo, com dados reais, sem genéricos.
