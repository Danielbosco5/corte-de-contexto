const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const dados = {documento:'🙂abc', tamanho:3, sobreposicao:1};
  assert.deepEqual(analisar(dados).linhas, [[1,0,3,'🙂ab'],[2,2,4,'bc']]);
  assert.throws(() => analisar({...dados, sobreposicao:3}));
});
