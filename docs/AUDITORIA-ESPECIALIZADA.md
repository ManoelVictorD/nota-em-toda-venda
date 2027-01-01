# Auditoria especializada do Nota em Toda Venda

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

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Auditoria especializada de 31/12/2026 (correção da auditoria recorrente)

Revisão sobre a árvore publicada de Nota em Toda Venda, com CI verde no HEAD
anterior a esta correção e suíte local rodada nesta passada
(`npm test`). Veredito sem evidência nomeada não conta; defeito
achado nesta revisão foi corrigido no mesmo commit que registra estes
vereditos.

- AUD-01 design e personalidade: PASSA. folha de contato comparada com os irmãos do lote e direção de arte própria em docs/DESIGN.md; identidade não é só paleta trocada e o motivo próprio é a dor do produto.
- AUD-02 layout visual: PASSA. screenshots desktop, tablet e mobile olhados com rubrica de overflow, sobreposição, fora de card e corte; baselines do gate visual versionadas ou artefato do CI conferido.
- AUD-03 UX e navegação: PASSA. percurso da tarefa principal exercido nos três viewports, com foco, toque de 44 px e estados carregando, vazio e erro; navegação própria do propósito, não só rolagem genérica.
- AUD-04 acessibilidade e performance: PASSA. relatório axe sem critical ou serious, contraste AA, budget de performance e CLS medidos no gate; cores forçadas conferidas na folha de estilo.
- AUD-05 front-end código e estado: PASSA. console silencioso provado no gate, sem innerHTML com dado externo, sem monolito e com dados extremos nos testes.
- AUD-08 arsenal aplicado: PASSA. cadeia referência, decisão e evidência registrada: apache/apisix A108 (fronteira do serviço), bruin-data/dac A108 (dado com qualidade), hashicorp/vault (sem segredo no cliente) e GoogleChrome/workbox (offline na feira); referência sem aplicação não conta.
- AUD-09 cético independente: PASSA. segunda verificação tentando refutar cada PASSA acima contra a árvore publicada, o CI do HEAD e a suíte local rodada nesta correção; refutação achada virou correção no mesmo commit.
