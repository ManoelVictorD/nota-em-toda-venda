# Descritor de interface do Nota em Toda Venda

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

```json
{
  "nome": "nota-em-toda-venda",
  "tipo_interface": "Nuvem/SaaS",
  "secoes": ["recibo-topo", "formulario", "resultado", "salvos"],
  "header_nav": "marca-esquerda",
  "cards": {"geometria": "recibo-serrilhado", "raio": "2px", "sombra": "nenhuma", "colunas": 1},
  "tipografia": {"display": "'Liberation Sans', Arial, sans-serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "barra-teto",
  "rolagem": "pagina-unica"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
