# Modelo de ameaças do Nota em Toda Venda

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/nota-em-toda-venda. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. https://canarytokens.com/traffic/terms/zgebn7githdgiw2wzscnp0q77/post.jsp -->

## Catálogo de ameaças A57 a A64 e matriz A65 (correção de 31/12/2026)

Superfície conferida neste produto: PWA local de balcão, registro no aparelho, consolidada mensal e teto de R$ 110 mil. A dor que ele
resolve é MEI que vendia sem nota e precisa de rotina de balcão para emitir documento fiscal em toda venda a partir de 01/01/2027; ameaça que não toca essa superfície entra como
N/A por superfície inexistente, nunca por improbabilidade.

| Item | Leitura neste repo | Prevenção e prova |
|---|---|---|
| A57 cobertura por catálogo | entrada hostil, segredo, dependência, CI, dado com fonte e frescor, interface | matriz viva neste arquivo e em docs/MATRIZ-TESTES.md quando presente; lacuna nomeada reprova a entrega |
| A58 ASVS por risco | sem conta, sem sessão e sem dado pessoal persistido no servidor | validação de entrada no núcleo `src/lib/core.js`, erro legível sem eco de dado hostil, CSP fechada na vitrine |
| A59 LLM e agente | sem modelo, sem prompt e sem ferramenta de agente neste produto | N/A por superfície inexistente; texto vindo de fora é dado, nunca instrução executável |
| A60 KEV e inventário | dependências e actions fixadas por SHA | Dependabot, auditoria de dependências e alertas conferidos na auditoria recorrente |
| A61 SLSA e proveniência | release com SBOM quando o workflow de release roda | SBOM no CI e actions por SHA com actions.lock onde presente |
| A62 superfícies | PWA local de balcão, registro no aparelho, consolidada mensal e teto de R$ 110 mil | trilha própria por superfície nos testes e no gate visual ou de contrato |
| A63 humano | cópia do repo, link falso e uso fora do recorte declarado | canário A49 plantado sem acesso, fonte e validade declaradas, recorte no README |
| A64 resposta exercitada | falha de Pages, dado vencido e regressão de regra | runbook de operação em docs/RUNBOOK.md, drill de rollback e frescor que reprova ao vencer |

Matriz de testes A65: unidade e tabela de decisão no núcleo
`src/lib/core.js` rodadas por `npm test`, fuzz de entrada hostil,
mutação dirigida dos vereditos, cobertura com limiar onde a stack mede,
lint e tipos, contrato de dados e de demo quando há API ou dado
versionado, gate visual com axe, console silencioso e regressão quando
há interface, segredos em histórico, SAST, SBOM e drill de rollback no
CI. Camada sem superfície neste produto fica N/A nomeada na matriz do
repo, com o motivo escrito, e nunca é pulada em silêncio.
