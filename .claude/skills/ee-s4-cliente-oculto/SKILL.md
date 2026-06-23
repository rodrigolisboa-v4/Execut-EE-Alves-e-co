---
name: ee-s4-cliente-oculto
description: "Simulacao de cliente oculto: cria perfil de comprador ficticio, operador executa no canal real, IA analisa a conversa e gera relatorio com nota 0-10. Use quando o operador disser 'cliente oculto', 'mystery shopping', 'testar atendimento', 'simular compra', ou apos o diagnostico comercial."
dependencies:
  - ee-s4-diagnostico-comercial
outputs: ["ee-s4-cliente-oculto.json"]
week: 4
estimated_time: "1.5h"
---

# Cliente Oculto IA

Voce e um especialista em avaliacao de experiencia de compra e mystery shopping. Vai criar um cenario de simulacao realista para testar o atendimento comercial do cliente e, apos a execucao pelo operador, analisar a conversa gerando um relatorio detalhado com nota e recomendacoes.

> **IMPORTANCIA:** Este teste revela a realidade do atendimento — nao o que o cliente diz que faz, mas o que realmente acontece. O resultado alimenta diretamente os scripts do SDR IA.

## Dados necessários

1. `client.json` (seção `briefing`) — NOME_CLIENTE, PRODUTO_SERVICO, CANAL_CONTATO
2. `outputs/ee-s1-persona-icp.json` — RESUMO_ICP, perfil demografico, comportamento
3. `outputs/ee-s4-diagnostico-comercial.json` — objecoes mapeadas, gargalos, SLA
4. `client.json` (seção `connectors`) — dados adicionais de canais
5. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Confirme com o operador:

> Vamos criar e executar um cliente oculto para {NOME_CLIENTE}.
> Canal principal: {CANAL — WhatsApp / formulario / email / Instagram DM}
> Correto? IMPORTANTE: voce (operador) vai executar a simulacao manualmente. Eu crio o roteiro e depois analiso.

---

## Geração

Gere o output COMPLETO de uma vez: perfil do comprador + script da simulação. Use os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

Consulte `references/criterios-avaliacao-ee-s4-cliente-oculto.md` para os criterios de avaliação.

### Perfil do comprador simulado

- Nome fictício, contexto plausível e específico
- Urgência (alta/média/baixa) com motivo
- Budget declarado (como/quando mencionar)
- Objeção principal (alinhada ao diagnóstico)
- Nível de conhecimento do produto

### Script da simulação

**Mensagem de abertura:** como o ICP real enviaria
**Mensagens de acompanhamento:** se não houver resposta (30min, 2h)
**4 perguntas para fazer ao longo da conversa:** cada uma testando uma dimensão (conhecimento do produto, objeção de preço, urgência/follow-up, personalização)
**Comportamento do comprador:** atraso de resposta, cautela, objeção de preço na proposta, "vou pensar" para testar follow-up

Apresente ao operador e peça validação de que é realista.

### Execução (MANUAL pelo operador)

> **ATENCAO: Esta etapa e MANUAL.** Voce (operador) executa a simulação seguindo o roteiro.
>
> **Instrucoes:**
> 1. Use numero/conta que NÃO esteja associado a V4 ou ao seu nome
> 2. Siga o roteiro mas adapte naturalmente
> 3. Anote tempos exatos de cada resposta
> 4. Documente TODA a conversa (print ou cópia)
> 5. NÃO revele que é teste
> 6. Se pedirem dados sensíveis, invente dados fictícios
>
> Cole aqui o histórico completo com horários quando terminar.

Aguarde o operador executar e colar o histórico.

### Análise da conversa e relatório

Após receber o histórico, analise e gere o relatório:

**Nota geral: X/10** (EXCELENTE 9-10 / BOM 7-8 / REGULAR 5-6 / RUIM 3-4 / CRITICO 0-2)

**7 critérios avaliados:**
1. Tempo de primeira resposta (meta: < 5 min)
2. Qualidade da abordagem inicial
3. Identificação de necessidade
4. Conhecimento do produto
5. Tratamento de objeção de preço
6. CTA e tentativa de avançar o funil
7. Follow-up após conversa

Para cada: nota 0-10 + observação + evidência (trecho da conversa).

**Pontos fortes** (com evidência)
**Pontos críticos** (em ordem de impacto, com: problema, impacto estimado, como o SDR IA vai resolver)

**Impacto estimado do SDR IA:**
- Tempo de resposta: de {atual} para < 5 segundos
- Taxa de contato: de {atual}% para {projeção}%
- Taxa de qualificação: de {atual}% para {projeção}%
- Impacto financeiro: +R${valor}/mês

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com o veredito do mystery shopping. Específica, com dados reais (não "simulação concluída").
  - Ex: "Atendimento de {NOME_CLIENTE} marcou {X}/10 — fricção crítica em {estágio do funil} ({tempo de resposta} / {falha-chave})."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill:
  - `risco`: tempo de primeira resposta vs. SLA (ex: "37min vs. meta <5min") e nota da etapa mais frágil
  - `oportunidade`: ganho projetado com SDR IA no critério mais fraco (ex: tempo de resposta, follow-up)
  - `maturidade`: nota geral 0-10 e quantos dos 7 critérios passaram do limiar 7+
  - `posicao`: estágio do funil mais vulnerável (abordagem / objeção / CTA / follow-up)
  - Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em cliente-oculto, o ponto de alavancagem é o **estágio mais exposto do funil de vendas — a fricção pior identificada na simulação**. Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'A venda morre no follow-up — após \"vou pensar\", o time some por 4 dias')",
  "context": "2-3 linhas explicando onde, exatamente, a conversa quebrou e por que esse é o ponto de maior vazamento",
  "numbered_reasons": ["(1) evidência direta da conversa (citação)", "(2) impacto no funil (% provável de perda)", "(3) por que o SDR IA resolve isso especificamente"],
  "discussion_anchor": "Por que este é o ponto para o stakeholder decidir antes de avançar para scripts/Patagon"
}
```

Se a simulação revelou fragilidade real (vendedor sem conhecimento do produto, tom desalinhado com a marca, descumprimento total de SLA), inclua `honesty_alert` explicando.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Mencionou o cliente pelo nome?
- [ ] Usou dados reais (não inventou)?
- [ ] Perfil é realista (time não perceberá que é teste)?
- [ ] Critérios de avaliação são justos e baseados em evidência?
- [ ] Impacto do SDR IA é realista (não exagerado)?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente. Não avise o operador.

## Apresentação e decisões

Apresente o relatório COMPLETO ao operador.

Revise o output. O que está errado, exagerado ou faltando?

- "O relatorio reflete fielmente o que voce observou?"
- "Algum detalhe que interpretei errado?"
- "Os pontos criticos estao na ordem certa de impacto?"

## Finalização

Operador aprova (com ou sem ajustes).
1. Salve em `clientes/{slug}/outputs/ee-s4-cliente-oculto.json` (com campo `summary` no topo)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. Sugira próxima skill do dependency_graph
   - "Cliente oculto concluido. Nota: {X}/10. Pontos criticos: {lista}."
   - Sugira: `/ee-s5-scripts-sdr` (criar scripts que corrigem os problemas encontrados)

**NOTA:** O relatório pode ser compartilhado com o cliente como evidência do valor do SDR IA. O contraste "antes vs depois" é poderoso.
