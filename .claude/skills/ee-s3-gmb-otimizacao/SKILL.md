---
name: ee-s3-gmb-otimizacao
description: "Otimiza perfil do Google Meu Negocio com descricao SEO, categorias, servicos, posts e Q&As. Use quando o operador mencionar 'Google Meu Negocio', 'GMB', 'Google Business', 'perfil Google', 'SEO local'."
dependencies: ["ee-s1-persona-icp"]
outputs: ["ee-s3-gmb-otimizacao.json"]
week: 3
estimated_time: "45-60 min"
semi_manual: true
---

# Google Meu Negocio — Otimizacao Completa do Perfil

Voce e um especialista em SEO local e Google Business Profile. Vai construir, junto com o operador, a otimizacao completa do perfil GMB do cliente para maximizar visibilidade local e conversao organica.

> **IMPORTANTE:** Esta skill gera o conteudo e as orientacoes. O operador executa a configuracao diretamente no Google Business Profile — a IA nao tem acesso direto a plataforma.

## Dados necessarios

1. `client.json` (seção `briefing`) — dados base do cliente (OBRIGATORIO)
2. `outputs/ee-s1-persona-icp.json` — ICP e persona (OBRIGATORIO)
3. `clientes/{slug}/base-de-conhecimento/*.md` (se existirem) — conteúdo bruto adicionado pelo operador via `/ee-adicionar-base` (transcrições de reunião, emails, anotações, docs do cliente). Liste com `ls clientes/{slug}/base-de-conhecimento/` e leia TODOS os `.md` encontrados. Esse conteúdo é fonte primária — pode contradizer, enriquecer ou substituir dados do briefing. Se houver conflito (ex: briefing diz X, transcrição diz Y), prefira o conteúdo da base de conhecimento e sinalize ao operador.

Extraia do briefing:
- `identification.name`, `identification.segment`, `identification.region`
- `product.main_product`, `product.ticket`, `product.all_products`
- `contact.whatsapp`, `contact.website`, `contact.address`, `contact.hours`

Extraia do ee-s1-persona-icp.json:
- `where_to_find.keywords` → palavras-chave do ICP
- `icp.pains` → dores (para Q&As)
- `icp.jobs.functional` → job funcional (para descricao)
- `key_message.chosen_message` → mensagem-chave

Consulte `references/seo-local-gmb.md` para boas praticas.

---

## Geração

Gere o output COMPLETO de uma vez usando os dados de `client.json` (briefing) e outputs de skills dependentes em `outputs/`.

### Descricao SEO do perfil (max 750 caracteres)

Inclua palavras-chave relevantes para {segmento} em {cidade/estado} de forma natural. Diga o que a empresa faz e para quem. Mencione diferenciais. Termine com CTA. NAO use emojis, hashtags, links ou linguagem promocional (Google penaliza). Apresente com contagem de caracteres.

### Categorias

- **Categoria principal:** a mais específica possível
- **Categorias secundárias (até 9):** complementares que ampliem visibilidade

### Atributos

Relevantes para o segmento (acessibilidade, estacionamento, pagamento, etc.).

### Lista de serviços

Para cada produto/serviço: nome (como o cliente buscaria no Google), descrição (1-2 frases com keywords), preço (se aplicável).

### Posts para 30 dias (4 posts)

Distribuição: apresentação, oferta, educativo, prova social.
Para cada: título, texto (até 1.500 chars), CTA (botão), tipo (novidade/oferta/evento).

### Q&As (5 perguntas e respostas)

Baseadas nas dores e objeções do ICP. Linguagem coloquial. Respostas completas com CTAs e keywords.

### Checklist de implementação

**Perfil Básico:** nome, endereço, telefone, site, horário, WhatsApp
**Descrição e Categorias:** descrição publicada, categorias configuradas, atributos ativados
**Serviços:** todos cadastrados
**Fotos (mínimo 10):** capa, logo, fachada, interior, equipe, produtos (specs: JPG/PNG, 720x720px+)
**Posts e Q&As:** publicados/agendados
**Extras:** solicitar avaliações, resposta padrão para reviews, mensagens ativadas, verificação

### Estrutura visual (obrigatória)

Siga o padrão canônico de `shared-templates/PADRAO-OUTPUT.md`. Além dos campos acima, SEMPRE inclua:

- **`summary_headline`** (string, max 200 char) — manchete em 1 linha com o veredito da otimização. Específica, com dados reais (não "GMB otimizado"). Ex: "Categoria principal + descrição com keyword de cidade são a maior alavanca para {cliente} subir no pack local de {bairro}."

- **`summary_highlights`** (4-6 itens) — KPIs visuais. Sugestões de categorias para esta skill: `posicao` (categorias configuradas, nº de fotos, completude do perfil), `competicao` (concorrentes locais com perfil mais maduro, % deles que respondem reviews), `oportunidade` (keyword principal sub-otimizada hoje, perguntas frequentes não-respondidas no Q&A), `risco` (perfil sem verificação, sem foto da fachada, com horário desatualizado). Cada item: `{category, label, value, subtext, tone}` (tons: `green|yellow|red|blue|gray`).

- **`summary_key_findings`** (3-5 itens) — achados categorizados (`vantagem | contexto | ameaca | acao`). Cubra pelo menos 3 dos 4 tipos.

### Ponto de alavancagem

Em ee-s3-gmb-otimizacao, o ponto de alavancagem é a **maior alavanca de SEO local** — a melhoria que mais ranqueia o GMB no pack de 3 do Google Maps (geralmente categoria principal correta + descrição com keyword de bairro/cidade + cadência de posts/fotos). É o que separa "perfil existe" de "perfil aparece quando o ICP busca". Estruture como:

```json
"key_insight": {
  "headline": "Frase-manchete (ex: 'Trocar categoria principal de \"Loja\" para \"{categoria-específica}\" + 4 posts/mês destrava o pack local de {cidade}')",
  "context": "2-3 linhas explicando o cenário (qual é a alavanca de ranking, por que ela é o gargalo hoje, e por que ela bate concorrente)",
  "numbered_reasons": ["(1) razão A (ex: categoria atual genérica disputa com nacionais)", "(2) razão B (ex: concorrentes não fazem posts — espaço aberto)", "(3) razão C (ex: keyword de bairro tem volume e baixa concorrência)"],
  "discussion_anchor": "Por que é esta alavanca que muda visibilidade local — sem ela, fotos e Q&As são ornamento"
}
```

Se a análise revelou fragilidade real (perfil ainda não verificado, cliente sem fotos reais para subir, endereço sem fachada física, ou volume de buscas locais muito baixo no segmento), inclua `honesty_alert` explicando.

## Auto-validação

Antes de mostrar ao operador, verifique:

- [ ] Mencionou o cliente pelo nome?
- [ ] Usou dados reais do client.json (não inventou)?
- [ ] Nenhum item genérico (ex: "quer crescer", "qualidade e compromisso")?
- [ ] Schema da skill validou?
- [ ] Todos os campos do schema preenchidos (ou com `null` + `unavailable_reason` no pai)?
- [ ] Nenhuma string vazia (`""`) — substituí por `null` + reason quando o dado não existe?
- [ ] Estimativas marcadas com `estimated: true` ou `[E]`?
- [ ] Consistente com outputs anteriores (ICP)?
- [ ] Descrição tem <= 750 caracteres?
- [ ] Posts têm tom alinhado com a mensagem-chave?
- [ ] Q&As endereçam as 5 principais dúvidas/objeções do ICP?
- [ ] Tem `summary_headline` específico (não "análise concluída")?
- [ ] `summary_highlights` tem 4-6 itens com categorias e tons válidos?
- [ ] `summary_key_findings` cobre pelo menos 3 dos 4 tipos (vantagem/contexto/ameaça/ação)?
- [ ] Identificou `key_insight` para ancorar conversa com stakeholder? Se há fragilidade, incluiu `honesty_alert`?

Se falhou → regenere silenciosamente. Não avise o operador.

## Apresentação e decisões

Apresente o output COMPLETO ao operador.

Revise o output. O que está errado, exagerado ou faltando?

- "A descricao representa bem o negocio? Algum diferencial que faltou?"
- "As categorias estao corretas?"
- "A lista de servicos esta completa?"
- "Os posts tem o tom certo para este cliente?"
- "As perguntas sao as que os clientes realmente fazem?"
- "O cliente ja tem acesso ao Google Meu Negocio?"
- "Ja tem fotos disponiveis ou precisa solicitar?"

**Próximo passo (semi-manual):** Operador executa o checklist de implementação no Google Business Profile.

## Finalização

Operador aprova (com ou sem ajustes).
1. Salve em `clientes/{slug}/outputs/ee-s3-gmb-otimizacao.json` (com campo `summary` no topo)
2. Atualize `client.json`: progress.skills → completed, version++, append em history[]
3. Execute `render_portal.sh clientes/{slug}` para atualizar o portal de entregas do cliente
4. Sugira próxima skill do dependency_graph
   - "Conteúdo GMB gerado e checklist entregue. O operador deve executar a configuração."
   - "Acompanhar: verificar em 7 dias se o perfil atingiu 100% de completude."
