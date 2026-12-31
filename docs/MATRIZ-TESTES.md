# Matriz de testes do Nota em Toda Venda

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

| Camada | Cobertura neste produto | Evidência |
|---|---|---|
| Unidade | Regras puras, validadores, armazenamento, relatório e interface | Vitest com coverage e piso medido |
| Integração | Formulário, resultado, salvos, exportação e importação | Testes de interface e gate visual no CI |
| Ponta a ponta | Exemplo determinístico nos três tamanhos de tela | Console silencioso, axe e regressão visual |
| Fuzz | Entradas aleatórias com semente fixa | `scripts/fuzz.mjs`, 4000 iterações |
| Mutação | Núcleo puro com Stryker e quebra no piso | Workflow semanal de mutação |
| Segurança | SAST, segredos, dependências e cabeçalhos | Semgrep, CodeQL, Gitleaks, TruffleHog, Trivy e ZAP agendado |
| Performance | Orçamento de tamanho, carregamento e deslocamento de layout | `scripts/performance-budget.mjs` |
| Acessibilidade | Teclado, foco visível, contraste e axe | `scripts/teclado-check.mjs` e `scripts/axe-check.mjs` |
| Hardware | Não se aplica quando não há aparelho físico neste recorte, salvo firmware documentado no tipo IoT | Roteiro de bancada no repositório quando couber |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
