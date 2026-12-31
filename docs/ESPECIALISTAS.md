# Especialistas e vereditos do Nota em Toda Venda

Produto do tipo Nuvem/SaaS, lote de 31/12/2026, row 4004 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

A partir de 01/01/2027 o MEI passa a emitir documento fiscal em toda venda e serviço, inclusive para pessoa física, com teto de R$ 110 mil e até dois empregados (LC 238/2026), e quem vendia sem nota precisa de rotina nova no balcão.

Rotina de balcão do MEI para emitir documento fiscal em toda venda e serviço a partir de 01/01/2027, com rota por tipo de cliente, teto de R$ 110 mil, consolidada mensal e controle local.

## Fatos deste documento

- Campos de entrada: tipoCliente, tipoOperacao, valor, dataOperacao, faturamentoAno, empregados.
- Fontes com data: nota (2026-12-08); nfse (2026-12-08); simplificada (2026-12-08); teto (2026-10-21); empregados (2026-10-21).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| apache/apisix (A108, 2026-12-31) | Desenho de serviço com fronteira clara: a rota do documento e regra pura, a emissão real fica no emissor oficial | docs/SAAS.md com desenho multi-inquilino e ressalva honesta de emissão oficial |
| bruin-data/dac (A108, 2026-12-31) | Dado como produto com qualidade declarada: teto, uso do teto e frescor aparecem com fonte e data | metricas de teto e uso em src/lib/core.js; FRESCOR em src/lib/dados.js com teste de frescor |
| hashicorp/vault (Cybersecurity) | Nenhum segredo no cliente: sem certificado, sem senha e sem credencial guardada no navegador | THREAT-MODEL.md e trava de segredos Gitleaks/TruffleHog no CI |
| GoogleChrome/workbox (PWA) | Funciona na feira sem sinal: offline, registro local e exportação em JSON | service worker e src/lib/store.js com importação validada campo a campo |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
