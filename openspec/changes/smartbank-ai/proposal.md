# Proposta: SmartBank AI

## Por quê

Demonstrar, no desafio da DIO, como dados de Open Finance obtidos no Sandbox da Plaid podem ser
apresentados em um painel e explicados por um assistente em linguagem natural.

## O que muda

- Painel financeiro com saldo líquido, ativos, dívidas, saídas totais e contas consultadas.
- Página de contas, separando ativos e dívidas.
- Histórico de transações agrupado por categoria, com filtro por tipo de saída.
- Gráficos interativos de categorias de saídas.
- Análise de padrões financeiros e sugestões de organização.
- Chat de assistência em português, com perguntas rápidas.

## Dados

Os dados são fictícios e vêm da API Sandbox da Plaid, registrados em
`src/data/plaid-sandbox.json`: 14 contas e 49 transações, sem registros adicionais.

| Item | Valor |
| --- | --- |
| Ativos (6 contas de depósito, 2 de investimento) | US$ 86.541,74 |
| Dívidas (2 cartões, 4 empréstimos) | US$ 163.705,89 |
| Saídas (42 lançamentos) | US$ 33.448,38 |
| Entradas (7 lançamentos) | US$ 1.516,88 |
| Transferências | US$ 20.550,00 |
| Pagamentos de empréstimos | US$ 6.310,50 |
| Alimentação e bebidas | US$ 1.548,99 |
| Outras categorias | US$ 5.038,89 |

## Fora do escopo

- Conexão com bancos reais ou coleta de credenciais.
- Conexão MCP ativa dentro do aplicativo.
- Categoria de cada transação e vínculo entre transações e contas, que não estão na origem e não
  são inferidos.
- Persistência do histórico do chat.

## Impacto

Aplicação nova, sem serviços externos, pronta para publicação e exportação para o GitHub.
