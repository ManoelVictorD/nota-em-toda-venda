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

## Vereditos ESP-01 a ESP-21 (correção de 31/12/2026)

Cadeia referência, decisão e evidência por disciplina, amarrada à
árvore publicada e revalidada nesta correção. Arsenal aplicado neste
produto: apache/apisix A108 (fronteira do serviço), bruin-data/dac A108 (dado com qualidade), hashicorp/vault (sem segredo no cliente) e GoogleChrome/workbox (offline na feira). Push novo invalida o veredito afetado.

- ESP-01 Produto e requisitos: PASSA. dor nomeada e recorte declarado: MEI que vendia sem nota e precisa de rotina de balcão para emitir documento fiscal em toda venda a partir de 01/01/2027; evidência no README e nos dados com fonte e validade.
- ESP-02 Arquitetura de software: PASSA. núcleo puro testável em `src/lib/core.js` com bordas finas de interface e CLI quando há; evidência na suíte `npm test`.
- ESP-03 UX, UI e design system: PASSA. identidade própria com tokens, sem arquétipo repetido; evidência em docs/DESIGN.md e no gate visual de três larguras.
- ESP-04 Front-end: PASSA. DOM sem innerHTML com dado externo, console silencioso e foco visível; evidência no gate visual e nos testes de interface.
- ESP-05 Back-end e API: N/A. sem servidor próprio neste produto; a superfície é local e a validação fica no núcleo testado.
- ESP-06 Dados e BI: PASSA. dado com fonte, data, validade e frescor que reprova ao vencer; campo não publicado nunca vira zero inventado.
- ESP-07 Mobile e PWA: PASSA. matriz de larguras de 320 a 1920 px sem rolagem horizontal, alvo de toque de 44 px e estados completos.
- ESP-08 Desktop: N/A. sem aplicativo desktop; web, CLI e firmware quando há cobrem a superfície declarada.
- ESP-09 IoT e embarcado: N/A. sem firmware nem hardware neste produto.
- ESP-10 Cloud, DevOps e SRE: PASSA. Pages com uptime horário, runbook de operação específico em docs/RUNBOOK.md, actions por SHA e drill de rollback.
- ESP-11 Segurança ofensiva: PASSA. fuzz de entrada hostil e suíte adversária da superfície; achado de scanner corrigido na causa, nunca dispensado sem correção.
- ESP-12 Segurança defensiva e AppSec: PASSA. CodeQL e Semgrep, segredos em histórico com Gitleaks e TruffleHog, Dependabot e push protection conferidos.
- ESP-13 Privacidade, LGPD e governança: PASSA. sem coleta e sem dado pessoal persistido em servidor; PRIVACY.md declara o recorte e a auditoria guarda só contagens quando há API.
- ESP-14 QA e testes: PASSA. matriz A65 com unidade, fuzz, mutação dirigida, contrato e gate visual conforme a superfície; evidência em `npm test` e no CI.
- ESP-15 Performance: PASSA. orçamento de performance medido no CI e página leve sem imagem pesada; evidência no script de budget do repo.
- ESP-16 Acessibilidade: PASSA. axe sem critical ou serious, contraste, foco visível, movimento reduzido e cores forçadas do sistema na folha de estilo.
- ESP-17 Código limpo e higiene: PASSA. lint e tipos verdes no CI, sem monolito de interface e sem travessão nos materiais.
- ESP-18 Documentação e DX: PASSA. README com exemplo, THREAT-MODEL com catálogo A57 a A64, matriz A65, runbook e llms.txt quando presente.
- ESP-19 Release e supply chain: PASSA. SBOM no CI, actions fixadas por SHA e Socket quando o workflow roda; evidência nos workflows versionados.
- ESP-20 Observabilidade e incidente: PASSA. uptime horário, security.txt publicado, issue de alerta e runbook com subida, saúde, diagnóstico, rollback e escalação.
- ESP-21 Dados, ML e IA Aplicada: PASSA. sem modelo nem inferência escondida: regra determinística com fonte oficial e validade; IA Aplicada aqui é automação conferível, não caixa-preta.
