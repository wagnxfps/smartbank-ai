# Design: SmartBank AI

## Arquitetura

```text
src/data/plaid-sandbox.json  dados fictícios do Sandbox da Plaid
src/lib/finance-data.ts   leitura do JSON, totais em centavos e formatação
src/lib/assistant.ts      assistente local por regras -> resposta em Markdown
src/components/           menu lateral, marca, gráficos, peças do chat (AI Elements)
src/routes/               uma página por rota
```

| Rota | Conteúdo |
| --- | --- |
| `/` | Painel: saldo líquido, indicadores, gráfico de categorias, perguntas rápidas |
| `/contas` | Contas e saldos, separados em ativos e dívidas |
| `/transacoes` | As 49 transações por mês, com filtro de saídas e entradas (`?tipo=`) |
| `/analise` | Movimentação por mês, saídas por categoria, padrões e sugestões |
| `/assistente` | Chat; `?q=` abre uma pergunta rápida já respondida |

## Decisões

- **Dados em centavos inteiros.** As categorias somam exatamente US$ 33.448,38, sem erro de
  ponto flutuante. Um teste garante essa consistência.
- **Classificação das saídas.** Cada categoria tem um tipo: transferência, pagamento de dívida,
  despesa de consumo ou outras saídas. Ativos e dívidas ficam separados nas contas.
- **Assistente local.** Regras por palavras-chave, sem modelo de linguagem nem rede. Perguntas
  fora dos dados recebem a resposta "não tenho essa informação".
- **Sem dados inventados nem inferidos.** O aplicativo mostra exatamente as 14 contas e as 49
  transações do arquivo. A origem não traz a categoria de cada transação nem a conta a que ela
  pertence, então a interface informa isso em vez de deduzir.
- **Sinal dos valores.** Valores positivos na origem são saídas (inclusive transferências) e
  negativos são entradas.
- **Ativos e dívidas.** Contas de depósito e investimento são ativos; cartões e empréstimos são
  dívidas. Limite de crédito disponível não conta como ativo.
- **Conversa única, sem persistência.** O chat tem um botão "Nova conversa" e some ao recarregar.
- **Sandbox e MCP.** Selo "Sandbox · dados fictícios" em todas as telas e aviso de "MCP não conectado" no menu.

## Visual

Tema escuro único, verde esmeralda como cor principal, tipografia Sora (títulos e valores) e
Manrope (texto). Menu lateral fixo no computador e menu deslizante no celular.

## Segurança

Nenhuma credencial, chave ou token no código; nenhum formulário pede dados bancários.
