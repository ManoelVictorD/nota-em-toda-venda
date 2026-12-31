
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!['pessoa-fisica', 'cnpj'].includes(e.tipoCliente)) erros.push('Informe se o cliente e pessoa física ou CNPJ.');
  if (!['venda', 'servico'].includes(e.tipoOperacao)) erros.push('Informe se e venda ou servico.');
  if (!Number.isFinite(e.valor) || e.valor <= 0 || e.valor > 10000000) erros.push('Informe o valor da operação, maior que zero.');
  if (!parseData(e.dataOperacao)) erros.push('Informe a data da operacao.');
  if (!Number.isFinite(e.faturamentoAno) || e.faturamentoAno < 0) erros.push('Informe o faturamento acumulado no ano.');
  if (!Number.isFinite(e.empregados) || e.empregados < 0 || e.empregados > 20) erros.push('Informe quantos empregados o MEI tem.');
  return erros;
}
export function tetoDoAno(ano) {
  if (ano <= 2026) return 81000;
  if (ano === 2027) return 110000;
  return 140000;
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const ano = Number(e.dataOperacao.slice(0, 4));
  const novaRegra = e.dataOperacao >= '2027-01-01';
  const teto = tetoDoAno(ano);
  const acumulado = e.faturamentoAno + e.valor;
  const usoTeto = arredondar((acumulado / teto) * 100, 1);
  const limiteMensal = arredondar(teto / 12, 2);
  const ultimoDiaMes = somarDias(somarMeses(`${e.dataOperacao.slice(0, 7)}-01`, 1), -1);
  let rota; let rotaDetalhe;
  if (!novaRegra && e.tipoCliente === 'pessoa-fisica') {
    rota = 'Dispensada para pessoa física em 2026';
    rotaDetalhe = 'Ate 31/12/2026 o MEI e dispensado de documento fiscal na venda a consumidor final pessoa física e obrigado quando o cliente tem CNPJ. A dispensa acaba na virada.';
  } else if (e.tipoOperacao === 'servico') {
    rota = 'NFS-e de padrão nacional';
    rotaDetalhe = 'Serviço pede Nota Fiscal de Serviço eletrônica de padrão nacional, emitida pelo Emissor Nacional, obrigatória e sem custo para o MEI.';
  } else if (e.tipoCliente === 'cnpj') {
    rota = 'Documento fiscal da venda para CNPJ';
    rotaDetalhe = 'Cliente com CNPJ sempre exigiu documento fiscal e continua exigindo. Emita o documento da venda no sistema da sua UF e guarde o XML.';
  } else {
    rota = 'Nota da venda, DASN-Simei ou consolidada mensal';
    rotaDetalhe = `Para pessoa física sem CNPJ há opções simplificadas: a DASN-Simei pode servir como documento fiscal eletrônico dessas vendas e a nota mensal consolidada pode reunir as vendas do mês até ${formatarData(ultimoDiaMes)}. Emitir na hora, venda a venda, continua sendo a rotina mais segura no balcao.`;
  }
  const estourou = acumulado > teto;
  const perto = !estourou && usoTeto >= 80;
  const empregadosOk = e.empregados <= (novaRegra ? 2 : 1);
  const r = resultadoBase(estourou || !empregadosOk ? 'grave' : perto ? 'atencao' : 'ok',
    rota,
    novaRegra ? 'DOCUMENTO FISCAL EM TODA VENDA' : 'REGRA DE 2026, VIRADA PERTO',
    `${e.tipoOperacao === 'venda' ? 'Venda' : 'Serviço'} de ${moeda(e.valor)} em ${formatarData(e.dataOperacao)} para ${e.tipoCliente === 'cnpj' ? 'cliente com CNPJ' : 'pessoa física'}. Rota: ${rota}. ${rotaDetalhe} Com esta operação o acumulado do ano vai a ${moeda(acumulado)}, ${pct(usoTeto)} do teto de ${moeda(teto)} de ${ano}.`);
  r.metricas = [
    { rotulo: 'Documento exigido', valor: novaRegra || e.tipoCliente === 'cnpj' ? 'Sim' : 'Dispensado em 2026', contexto: rota },
    { rotulo: 'Acumulado no ano', valor: moeda(acumulado), contexto: `${pct(usoTeto)} do teto de ${moeda(teto)}` },
    { rotulo: 'Teto mensal proporcional', valor: moeda(limiteMensal), contexto: ano === 2027 ? 'R$ 9.166,67 por mês em 2027' : `referência de ${ano}` },
    { rotulo: 'Prazo da consolidada', valor: formatarData(ultimoDiaMes), contexto: 'último dia do mês da operação' },
    { rotulo: 'Empregados', valor: `${e.empregados} de ${novaRegra ? 2 : 1}`, contexto: empregadosOk ? 'dentro do limite' : 'acima do limite do MEI' },
  ];
  r.sinais.push(sinal(novaRegra ? 'ok' : 'atencao', novaRegra ? 'Nota em toda venda e serviço' : 'Dispensa acaba em 01/01/2027',
    novaRegra
      ? 'Desde 01/01/2027 o MEI emite documento fiscal nas vendas e nas prestações de serviço, inclusive para pessoa física, sem a exceção do consumidor final.'
      : 'Em 2026 ainda vale a dispensa para pessoa fisica. Quem vendia sem nota precisa montar a rotina nova antes da virada, não depois da primeira venda de janeiro.', 'nota'));
  if (e.tipoOperacao === 'servico') r.sinais.push(sinal('ok', 'Serviço vai de NFS-e nacional', 'O Emissor Nacional e o caminho do serviço, sem custo para o MEI. Teste o acesso antes de precisar emitir com cliente esperando.', 'nfse'));
  if (e.tipoCliente === 'pessoa-fisica' && novaRegra && e.tipoOperacao === 'venda') r.sinais.push(sinal('atencao', 'Opção simplificada não é dispensa', 'DASN-Simei como documento e nota consolidada mensal são alternativas regulamentadas para pessoa física sem CNPJ. Elas não autorizam vender sem registro: a venda entra no controle do mesmo jeito.', 'simplificada'));
  r.sinais.push(sinal(estourou ? 'grave' : perto ? 'atencao' : 'ok', estourou ? 'Teto estourado' : perto ? 'Perto do teto' : 'Dentro do teto',
    `Acumulado de ${moeda(acumulado)} contra teto de ${moeda(teto)} em ${ano} (${pct(usoTeto)}). O teto sobe para R$ 110 mil em 2027 e R$ 140 mil a partir de 2028, com a condição de previsao da renuncia nas leis orcamentarias de 2027 a 2029.`, 'teto'));
  r.sinais.push(sinal(empregadosOk ? 'ok' : 'grave', empregadosOk ? 'Empregados dentro do limite' : 'Empregados acima do limite',
    novaRegra ? 'A partir de 01/01/2027 o MEI pode ter até dois empregados, cada um recebendo um salário mínimo ou o piso da categoria.' : 'Em 2026 o limite ainda e de um empregado. O segundo so entra a partir de 01/01/2027.', 'empregados'));
  r.listaConferencia = [
    'No balcao: fechar a venda, emitir ou registrar o documento e entregar o comprovante ao cliente.',
    'Conferir o tipo do cliente antes de emitir: pessoa física sem CNPJ tem opção simplificada, CNPJ nao.',
    'Guardar XML e PDF dos documentos do mês na mesma pasta, com backup fora do aparelho.',
    'Somar o acumulado toda semana contra o teto do ano, não so no fim do mes.',
    'Testar o acesso ao Emissor Nacional de NFS-e antes da primeira venda de serviço do ano.',
  ];
  r.roteiro = [
    'Registrar a operação no controle do dia com valor, cliente e documento emitido.',
    `Se usar a consolidada mensal, emitir até ${formatarData(ultimoDiaMes)}.`,
    'Fechar a semana conferindo acumulado, documentos faltantes e teto.',
    'Fechar o mês com a pasta de documentos completa para a declaração anual.',
  ];
  r.alertas = ['Ferramenta de rotina e conferencia. Não emite documento fiscal nem substitui o contador. A regra do documento da venda varia por UF: confirme o emissor da sua secretaria de fazenda.'];
  r.textoPronto = `Operação de ${moeda(e.valor)} em ${formatarData(e.dataOperacao)}: documento fiscal pela rota "${rota}". Acumulado do ano em ${moeda(acumulado)} (${pct(usoTeto)} do teto de ${moeda(teto)}).`;
  r.detalhe = { rota, teto, acumulado, usoTeto, ultimoDiaMes, novaRegra, empregadosOk };
  return fechar(r);
}
