# Corte de Contexto

Divida um documento em trechos sobrepostos e confira as posições de cada corte.

[**Abrir demonstração**](https://danielbosco5.github.io/corte-de-contexto/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Cole um texto no campo documento. Escolha o tamanho máximo e a sobreposição em caracteres. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Trechos | 4
Caracteres | 276
Repetidos | 45

## Como funciona

O corte procura um espaço em branco na metade final da janela. Se não houver uma quebra que permita avançar, usa o limite exato. Cada trecho preserva o texto original. A soma dos comprimentos inclui as partes repetidas.

O início é inclusivo e o fim é exclusivo. As posições começam em zero e contam pontos de código Unicode.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
