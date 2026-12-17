'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function analisar({ documento, tamanho, sobreposicao }) {
  exigir(texto(documento), 'Informe um documento.');
  exigir(Number.isInteger(tamanho) && tamanho > 0 && Number.isInteger(sobreposicao)
    && sobreposicao >= 0 && sobreposicao < tamanho, 'Use inteiros e sobreposição menor que o tamanho.');
  const chars = Array.from(documento);
  const linhas = [];
  let inicio = 0;
  let total = 0;
  while (inicio < chars.length) {
    let fim = Math.min(chars.length, inicio + tamanho);
    if (fim < chars.length) {
      const minimo = inicio + Math.max(sobreposicao, Math.floor(tamanho / 2));
      let corte = fim;
      while (corte > minimo && !/\s/.test(chars[corte - 1])) corte--;
      if (corte > minimo) fim = corte;
    }
    total += fim - inicio;
    exigir(linhas.length < 5000 && total <= 3000000, 'Reduza o texto ou a sobreposição.');
    linhas.push([linhas.length + 1, inicio, fim, chars.slice(inicio, fim).join('')]);
    if (fim === chars.length) break;
    inicio = fim - sobreposicao;
  }
  return {
    indicadores:[['Trechos',linhas.length],['Caracteres',chars.length],['Repetidos',total - chars.length]],
    barras:linhas.slice(0,6).map(([id, a, b]) => ['Trecho ' + id, b - a]),
    colunas:['Trecho','Início','Fim','Texto'], linhas
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
