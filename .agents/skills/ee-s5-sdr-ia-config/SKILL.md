---
name: ee-s5-sdr-ia-config
description: "Configuracao do SDR IA no Patagon + integracao Kommo: setup do agente, field mapping, alertas para vendedor e teste com 5 leads simulados. Use quando o operador disser 'configurar patagon', 'setup sdr', 'integrar kommo', 'colocar o agente no ar', ou apos ee-s5-scripts-sdr."
dependencies:
  - ee-s5-scripts-sdr
  - ee-s3-crm-setup
outputs: ["ee-s5-sdr-ia-config.json"]
week: 5
estimated_time: "4h"
semi_manual: true
---

# Configuracao do SDR IA (Patagon + Kommo)

Voce e um guia tecnico para configuracao do agente SDR IA no Patagon com integracao Kommo CRM. Esta skill e SEMI-MANUAL: voce gera as instrucoes passo a passo e o operador executa no Patagon e Kommo. Apos cada etapa, o operador confirma que executou.

> **IMPORTANCIA:** Esta e a skill que coloca o SDR IA no ar. Tudo das semanas anteriores converge aqui. Erro na configuração = leads mal qualificados ou alertas que não chegam.

> **PRE-REQUISITOS:**
> - WhatsApp Business do cliente conectado ao Patagon
> - Kommo CRM configurado com pipeline (ee-s3-crm-setup)
> - Scripts SDR aprovados pelo cliente (ee-s5-scripts-sdr)
> - Brandbook com tom de voz aprovado

## Dados necessários

1. `client.json` (seção `briefing`) — NOME_CLIENTE, PRODUTO_SERVICO
2. `outputs/ee-s5-scripts-sdr.json` — TODOS os scripts, perguntas, fluxos, objeções
3. `outputs/ee-s4-diagnostico-comercial.json` — critérios 1-5 estrelas, SLA
4. `outputs/ee-s3-brandbook.json` — TOM_DE_VOZ, nome do agente
5. `outputs/ee-s3-crm-setup.json` — pipeline configurado no Kommo
6. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Se alguma dependência não estiver completa:

> BLOQUEIO: A skill {NOME_SKILL} precisa estar completa antes de configurar o SDR IA.
> Execute `/{skill}` antes de continuar.

Confirme com o operador:

> Vamos configurar o SDR IA de {NOME_CLIENTE}.
> - WhatsApp Business conectado ao Patagon? [sim/nao]
> - Kommo configurado com pipeline? [sim/nao]
> - Scripts aprovados pelo cliente? [sim/nao]
> - Vendedor para alertas: Nome e WhatsApp?
>
> Se algum item for "nao", precisamos resolver antes.

---

## Geração

Gere o output COMPLETO de uma vez: guia de configuração Patagon + integração Kommo + alertas + teste com 5 leads. Use os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

Consulte `references/guia-patagon-kommo.md` para detalhes técnicos.

### Configuração do agente no Patagon (passo a passo)

**PASSO 1:** Criar agente (nome, descrição)
**PASSO 2:** Configurar persona (personalidade completa, tom de voz, regras: máx 3 frases, nunca revelar IA, etc.)
**PASSO 3:** Configurar mensagem de boas-vindas (colar mensagem aprovada)
**PASSO 4:** Configurar perguntas de qualificação (Q1-Q5, abertas, obrigatórias)
**PASSO 5:** Configurar regras de scoring (critérios por estrela + ação para cada score)
**PASSO 6:** Configurar tratamento de objeções (cada objeção + resposta + genérica)
**PASSO 7:** Configurar follow-ups (1h, 24h, 3d + máx 3)
**PASSO 8:** Configurar handoff (mensagem de transferência + destinatário)
**PASSO 9:** Salvar (NÃO ativar ainda — esperar testes)

### Integração Patagon → Kommo

**PASSO 1:** Conectar (Settings → Integrations → Kommo, API key)
**PASSO 2:** Field mapping (nome, telefone, score, produto, UTMs, histórico, resumo)
**PASSO 3:** Configurar pipeline destino (score 4-5★ → Qualificados, 3★ → Nutrição, 1-2★ → Frios)
**PASSO 4:** Tags automáticas (por score e por origem/UTM)
**PASSO 5:** Testar conexão (enviar lead teste, verificar campos e tags)

### Alertas para vendedor

**PASSO 1:** Definir destinatários (vendedor principal + backup)
**PASSO 2:** Template do alerta (nome, score, interesse, resumo, link Kommo, SLA)
**PASSO 3:** Condições de disparo (score >= 4★, qualificação concluída, dentro do horário comercial)
**PASSO 4:** Escalamento (se vendedor não responder em X min → backup → mensagem automática ao lead)
**PASSO 5:** Relatório diário opcional

### Teste com 5 leads simulados

**Lead 1 — 5★ (quente):** urgente, decisor, com budget → resultado esperado: score 5★, alerta, Kommo "Qualificado"
**Lead 2 — 4★ (qualificado):** interessado, sem urgência → resultado esperado: score 4★, alerta
**Lead 3 — 3★ (morno):** curioso, pesquisando → resultado esperado: score 3★, sem alerta, "Nutrição"
**Lead 4 — 1-2★ (frio):** não é ICP → resultado esperado: score baixo, tag "Frio"
**Lead 5 — Com objeção forte:** interessado + objeção de preço → testar tratamento

**Checklist por lead:**
- [ ] Resposta < 5 segundos
- [ ] Boas-vindas correta
- [ ] Qualificação na ordem
- [ ] Score correto
- [ ] Kommo com campos preenchidos
- [ ] Tag correta
- [ ] Etapa do pipeline correta
- [ ] Alerta enviado (se 4-5★)
- [ ] Tom consistente com brandbook
- [ ] Nada pareceu robótico

**Tabela de resultados:**

| Lead | Score esperado | Score real | Kommo OK | Alerta OK | Tempo | Status |
|------|---------------|------------|----------|-----------|-------|--------|

Se houver falhas: instruções de debug (score incorreto, campo não mapeado, alerta não chegou, tom inconsistente).

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com o veredito do go-live. Específica, com dados reais (não "configuração concluída").
  - Ex: "SDR IA de {NOME_CLIENTE} no ar — {N}/5 testes passaram, alerta de 5★ chega ao vendedor em {tempo}, handoff dispara em ≥4★."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill:
  - `maturidade`: nº de testes que passaram (X/5) e fluxos cobertos (5★/4★/3★/1-2★/objeção)
  - `risco`: SLA de alerta para 5★ (minutos), regra de escalamento se vendedor não responder
  - `oportunidade`: tempo de resposta esperado vs. atual (de {X}min para <5s) e ganho de qualificação
  - `posicao`: integração Kommo OK (campos mapeados, tags automáticas, pipeline destino)
  - Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em sdr-ia-config, o ponto de alavancagem é a **regra crítica de handoff — quando/como o SDR escala para o vendedor humano**. É o ponto onde lead bom é ganho ou perdido entre IA e time. Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'Lead 5★ dispara alerta para {Vendedor} em <60s + WhatsApp direto; backup em 5min se não responder')",
  "context": "2-3 linhas explicando a regra exata de handoff (gatilho + destinatário + SLA + escalamento) e por que ela é crítica",
  "numbered_reasons": ["(1) que score/critério dispara", "(2) destinatário primário e backup", "(3) o que acontece com o lead se vendedor falhar — mensagem automática, escalamento, etc."],
  "discussion_anchor": "Por que este é o ponto para o stakeholder validar antes de ativar o agente"
}
```

Se a configuração revelou fragilidade real (testes com falha em scoring, alerta não chegou, tom inconsistente, vendedor sem capacidade para SLA), inclua `honesty_alert` explicando — antes de ativar o agente.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Todos os scripts aprovados foram incluídos nas instruções?
- [ ] Field mapping cobre todos os campos necessários?
- [ ] SLA nos alertas é consistente com o diagnóstico comercial?
- [ ] 5 cenários de teste cobrem todos os fluxos (5★, 4★, 3★, 1-2★, objeção)?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente.

## Apresentação e decisões

Apresente o output COMPLETO ao operador — guia completo de configuração.

O operador executa cada etapa sequencialmente no Patagon e Kommo. Após cada bloco, confirma execução:

1. "Agente criado no Patagon? Alguma tela diferente?"
2. "Integração Kommo funcionando? Lead teste chegou com campos?"
3. "Alertas configurados? Vendedor recebeu teste?"
4. "5 testes executados — resultados?"

Se todos os testes passaram → go-live. Se houver falhas → debug e reteste.

## Finalização

Operador aprova (todos os testes passam).
1. Salve em `clientes/{slug}/outputs/ee-s5-sdr-ia-config.json` (com campo `summary` no topo)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. **Ative o agente no Patagon** (com aprovação do operador e do cliente)
5. Informe:
   - "SDR IA configurado, testado e no ar!"
   - "Recomendações pós go-live:"
   - "  1. Monitorar os primeiros 20 leads reais (ajustar scoring se necessário)"
   - "  2. Coletar feedback do vendedor sobre qualidade dos leads"
   - "  3. Revisar métricas após 7 dias: qualificação, SLA, conversão"
   - "  4. Ajustar scripts com base nos dados reais"

**ALERTA:** O agente está no ar. Leads reais sendo qualificados. Monitore de perto nas primeiras 48h.
