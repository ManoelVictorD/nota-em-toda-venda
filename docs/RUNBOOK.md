# Runbook de operação: Nota em Toda Venda

Rotina de balcão do MEI a partir de 01/01/2027: documento fiscal em
toda venda e serviço, rota por tipo de cliente, teto de R$ 110 mil e
consolidada mensal, tudo local no aparelho.

## Subida
PWA pelo workflow de Pages, com service worker para funcionar na feira
sem sinal. Antes de subir: `npm test`, gate visual e uma venda de cada
rota conferida no simulador, pessoa física e pessoa jurídica, porque
rota errada no balcão vira documento errado na hora. Emissão real é
no emissor oficial; este produto organiza a rotina e nunca guarda
certificado, senha ou credencial no navegador.

## Saúde e sinais do balcão
Uptime horário na vitrine e security.txt. Sinais que importam: uso do
teto se aproximando do limite, consolidada do mês divergindo das
vendas registradas e importação recusada por campo inválido, que é a
validação fazendo o trabalho dela. Frescor das regras em
`src/lib/dados.js` reprova ao vencer; regra fiscal vencida em silêncio
é o incidente principal deste produto.

## Diagnóstico
Venda que não entra: confira a validação campo a campo em
`src/lib/validators.js`; texto com caractere de controle é limpo, não
rejeitado sem explicação. Consolidada estranha: exporte o JSON local e
some fora do aparelho para separar erro de registro de erro de conta
em `src/lib/core.js`. Offline que não abre: service worker velho;
feche e reabra com rede uma vez para atualizar o shell.

## Rollback
Versão ruim no ar: reverta o commit, republique e confira uma venda
de cada rota. Registro local do MEI não é apagado por rollback de
código; se uma versão corrompeu registro, a exportação JSON anterior é
a fonte de recuperação e o incidente fica registrado com o período
afetado. Drill de rollback do CI prova o caminho técnico.

## Escalação
Dúvida fiscal escala para a fonte oficial citada nos dados, não para
opinião. Segurança pelo relato privado, principalmente qualquer
relato de credencial guardada, que por desenho não pode existir.
Mantenedor fecha com rota provada e consolidada conferida.
