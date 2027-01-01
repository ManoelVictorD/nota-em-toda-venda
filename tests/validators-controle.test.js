import { describe, expect, it } from 'vitest';
import { textoSeguro } from '../src/lib/validators.js';

// Regressao do alerta CodeQL js/overly-large-range: a faixa antiga
// casava caracteres alem dos controles pretendidos.
describe('textoSeguro e caracteres de controle', () => {
  it('remove controles e preserva texto comum', () => {
    expect(textoSeguro('venda\u0000\u0007ok\u001f')).toBe('vendaok');
    expect(textoSeguro('  nota do balcao  ')).toBe('nota do balcao');
    expect(textoSeguro('a\tb')).toBe('a\tb');
  });
  it('nao remove pontuacao nem letras acentuadas', () => {
    expect(textoSeguro('açaí, pão; 10,4%')).toBe('açaí, pão; 10,4%');
  });
});
