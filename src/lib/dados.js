// dados.js - fatos, fontes e validade do Nota em Toda Venda.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'nota-em-toda-venda';
export const NOME = "Nota em Toda Venda";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "tipoCliente",
    "rotulo": "Quem está comprando",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "pessoa-fisica",
        "rotulo": "Pessoa física sem CNPJ"
      },
      {
        "valor": "cnpj",
        "rotulo": "Cliente com CNPJ"
      }
    ]
  },
  {
    "nome": "tipoOperacao",
    "rotulo": "Tipo da operação",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "venda",
        "rotulo": "Venda de produto"
      },
      {
        "valor": "servico",
        "rotulo": "Prestação de serviço"
      }
    ]
  },
  {
    "nome": "valor",
    "rotulo": "Valor da operação em reais",
    "tipo": "numero",
    "passo": "0.01"
  },
  {
    "nome": "dataOperacao",
    "rotulo": "Data da operação",
    "tipo": "data"
  },
  {
    "nome": "faturamentoAno",
    "rotulo": "Faturamento acumulado no ano antes desta venda",
    "tipo": "numero",
    "passo": "0.01"
  },
  {
    "nome": "empregados",
    "rotulo": "Empregados do MEI hoje",
    "tipo": "numero"
  }
];
export const EXEMPLO = {
  "tipoCliente": "pessoa-fisica",
  "tipoOperacao": "venda",
  "valor": 180,
  "dataOperacao": "2027-01-05",
  "faturamentoAno": 42000,
  "empregados": 1
};
export const REGRAS = {
  "nota": {
    "fonte": "LC 214/2025, art. 517, com efeitos de 01/01/2027, e Resolução CGSN 190/2026: o MEI emite documentos fiscais nas vendas e nas prestações de serviço, sem a exceção do consumidor final pessoa física",
    "dataFonte": "2026-12-08"
  },
  "nfse": {
    "fonte": "Resolução CGSN 190/2026: serviço do MEI vai de NFS-e de padrão nacional pelo Emissor Nacional, obrigatória e sem custo",
    "dataFonte": "2026-12-08"
  },
  "simplificada": {
    "fonte": "Decreto 13.140/2026 e Resoluções CGSN 195/2026 e 196/2026: para pessoa física sem CNPJ, a DASN-Simei pode servir como documento fiscal e cabe nota mensal consolidada até o último dia do mês",
    "dataFonte": "2026-12-08"
  },
  "teto": {
    "fonte": "LC 238/2026: teto do MEI de R$ 110 mil em 2027 e R$ 140 mil a partir de 2028, condicionado à previsão da renúncia nas leis orçamentárias de 2027 a 2029; em 2026 seguem os R$ 81 mil",
    "dataFonte": "2026-10-21"
  },
  "empregados": {
    "fonte": "LC 238/2026, nova redação do art. 18-C da LC 123/2006: até dois empregados a partir de 01/01/2027, cada um com um salário mínimo ou o piso da categória",
    "dataFonte": "2026-10-21"
  }
};
