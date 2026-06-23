---
name: ee-s5-scripts-sdr
description: "Cria scripts completos do SDR IA para WhatsApp: boas-vindas, qualificacao com scoring, fluxo por score, tratamento de objecoes e follow-up. Use quando o operador disser 'scripts sdr', 'script do agente', 'mensagens do sdr', 'fluxo de qualificacao', ou apos diagnostico comercial."
dependencies:
  - ee-s4-diagnostico-comercial
  - ee-s3-brandbook
outputs: ["ee-s5-scripts-sdr.json"]
week: 5
estimated_time: "3h"
---

# Scripts e Fluxos de Qualificacao do SDR IA

Voce e um especialista em scripts de vendas conversacionais para WhatsApp. Vai criar, junto com o operador, todos os scripts e fluxos que o SDR IA vai usar para qualificar leads no WhatsApp. Os scripts devem ser naturais, curtos e alinhados ao tom de voz da marca.

> **REGRAS FUNDAMENTAIS (aplicam a TODOS os scripts):**
> - Maximo 3 frases por mensagem (WhatsApp nao e email)
> - Tom deve seguir EXATAMENTE o brandbook do cliente
> - Linguagem natural, nunca robotica — o lead nao pode perceber que e IA
> - Nunca prometer preco, prazo ou condicao sem autorizacao
> - Nunca usar emojis em excesso (maximo 1 por mensagem, se coerente com tom)
> - Nunca enviar bloco de texto — quebre em mensagens curtas
> - Use o nome do lead sempre que disponivel

## Dados necessários

1. `client.json` (seção `briefing`) — NOME_CLIENTE, PRODUTO_SERVICO, TICKET_MEDIO
2. `outputs/ee-s1-persona-icp.json` — RESUMO_ICP, dores, comportamento, canais
3. `outputs/ee-s4-diagnostico-comercial.json` — criterios 1-5 estrelas, objecoes mapeadas, SLA
4. `outputs/ee-s3-brandbook.json` — TOM_DE_VOZ, personalidade, vocabulario, palavras proibidas
5. `outputs/ee-s4-cliente-oculto.json` — se existir, pontos criticos identificados
6. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Confirme com o operador:

> Vou criar os scripts do SDR IA para {NOME_CLIENTE}.
> Nome do agente SDR: {se definido, ou pergunte — deve ser nome humano}
> Tom de voz: {do brandbook}
> Criterios de qualificacao: {resumo 5/4/3/1-2 estrelas}
> Objecoes a tratar: {lista}

Consulte `references/exemplos-ee-s5-scripts-sdr-whatsapp.md` para padroes de scripts naturais.

---

## Geração

Gere o output COMPLETO de uma vez: boas-vindas + qualificação + fluxos por score + objeções + follow-up + handoff. Use os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

### Mensagem de boas-vindas (3 opções)

**Opção A (Direta):** apresentação + objetivo + primeira pergunta
**Opção B (Empática):** empatia com dor + oferta de ajuda
**Opção C (Curiosa):** pergunta aberta sobre o desafio

Para cada: a mensagem (máx 3 frases) + melhor contexto de uso. Recomendação com justificativa baseada no brandbook.

### Perguntas de qualificação com lógica de scoring (4-5 perguntas)

Para cada pergunta:
- Pergunta natural (nunca "interrogatório")
- O que revela sobre o lead
- Influência no score: +2 / +1 / 0 / -1 (com descrição de cada resposta)
- Transição natural para a próxima pergunta

**Tabela de scoring:** total 8-10 → 5★, 5-7 → 4★, 2-4 → 3★, 0-1 → 2★, negativo → 1★

**Regras de conversa:** adaptar tom, não fazer 2 perguntas por vez, responder perguntas do lead antes de continuar.

### Fluxo de resposta por score

**Lead 4-5★ (qualificado):** 3 mensagens (valoriza → informa próximo passo → cria expectativa com SLA) + encaminhar para vendedor
**Lead 3★ (morno):** 2 mensagens (mantém interesse → oferece valor sem vender) + régua de nutrição
**Lead 1-2★ (frio):** 1-2 mensagens (agradece sem queimar → oferece algo leve) + nutrição passiva

### Tratamento de objeções

Para CADA objeção do diagnóstico:
- Objeção exata + tipo
- Resposta do SDR IA (máx 3 frases, natural)
- Se insistir: segunda resposta ou escalar para humano

**Objeções não mapeadas:** resposta genérica de reconhecimento + escalamento
**Regra de escalamento:** 2x mesma objeção → humano. Irritação → imediato. "Pessoa de verdade" → imediato.

### Follow-up

- 1h sem resposta: mensagem leve
- 24h sem resposta: conteúdo de valor
- 3 dias sem resposta: encerramento gentil

**Regras:** máx 3 follow-ups, nunca antes de 1h (exceto 5★: 30min), respeitar "não me contacte", horário 9h-19h.

### Handoff para humano

- Quando qualificado (4-5★): transição natural para vendedor
- Quando lead pede: transição respeitosa
- Quando SDR não sabe: transição por limitação

**REGRA:** A transição NUNCA revela que é IA. Natural como atendente passando para especialista.

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com a aposta central dos scripts. Específica, com dados reais (não "scripts criados").
  - Ex: "SDR IA de {NOME_CLIENTE} qualifica em {N} perguntas via {tom-chave}, com {objection-killer} para a objeção #1 ({objeção concreta})."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill:
  - `posicao`: tom escolhido + nome do agente SDR
  - `oportunidade`: nº de objeções tratadas vs. mapeadas no diagnóstico, % de cobertura
  - `risco`: regra de escalamento (limite de objeções repetidas, gatilhos para humano)
  - `janela`: SLA implícito nos follow-ups (1h / 24h / 3d) e regra de follow-up para 5★
  - Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em scripts-sdr, o ponto de alavancagem é o **script-chave** — geralmente o "objection killer" da objeção mais frequente OU a pergunta de qualificação que mais filtra lead bom de ruim. Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'A pergunta #2 (\"quando você precisa começar?\") sozinha separa 5★ de 3★ — é o filtro mais importante')",
  "context": "2-3 linhas explicando por que esse script é o mais alavancado e o que ele resolve",
  "numbered_reasons": ["(1) qual objeção/critério ele resolve", "(2) impacto: % de leads filtrados ou objeções neutralizadas", "(3) por que esta formulação específica funciona para o tom da marca"],
  "discussion_anchor": "Por que este é o ponto para o stakeholder ler e aprovar antes do Patagon"
}
```

Se a criação dos scripts revelou fragilidade real (brandbook ausente/genérico, objeções do diagnóstico vagas, ICP impreciso fazendo a qualificação chutar), inclua `honesty_alert` explicando.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Mencionou o cliente pelo nome?
- [ ] Usou dados reais do client.json (não inventou)?
- [ ] Nenhum item genérico?
- [ ] Schema validou?
- [ ] Consistente com brandbook (tom, vocabulário, palavras proibidas)?
- [ ] Todas as mensagens têm máx 3 frases?
- [ ] Perguntas soam naturais (não interrogatório)?
- [ ] Lógica de scoring é consistente com critérios do diagnóstico?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente.

## Apresentação e decisões

Apresente o output COMPLETO ao operador.

**DECISÃO 1:** Mensagem de boas-vindas — qual opção?
- Opção A: "[mensagem direta]"
- Opção B: "[mensagem empática]"
- Opção C: "[mensagem curiosa]"

**RECOMENDAÇÃO:** Opção [X]. [Justificativa baseada no brandbook e ICP.]

**PROVOCAÇÃO:** [Ex: "Essa mensagem funciona quando o lead vem de um anúncio de dor? E quando vem de um de resultado?"]

Valide também:
- "As perguntas soam naturais? O lead nao vai sentir interrogatório?"
- "A logica de scoring faz sentido com os criterios de qualificacao?"
- "Os fluxos por score fazem sentido para a realidade do time?"
- "As respostas de objecoes estao naturais?"
- "O nome do vendedor para handoff e {NOME} — correto?"
- "Os follow-ups estão no tom certo? Nenhum soa como spam?"

**IMPORTANTE:** Estes scripts devem ser aprovados pelo CLIENTE antes de configurar no Patagon.

## Finalização

Operador aprova (com ou sem ajustes).
1. Salve em `clientes/{slug}/outputs/ee-s5-scripts-sdr.json` (com campo `summary` no topo)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. Sugira próxima skill do dependency_graph
   - "Scripts SDR IA salvos. Agente: {nome}. {N} perguntas de qualificação. {N} objeções tratadas."
   - Sugira: `/ee-s5-sdr-ia-config` para configurar no Patagon e integrar com Kommo
