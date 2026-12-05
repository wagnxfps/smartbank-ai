# SmartBank AI

Assistente financeiro inteligente para consulta de contas bancárias, saldos, transações e
análise de padrões financeiros. Projeto do desafio educacional da DIO sobre inteligência
artificial, Open Finance e Model Context Protocol (MCP).

> **Ambiente Sandbox.** Todos os valores são dados fictícios obtidos em consultas à API Sandbox
> da Plaid. O aplicativo não se conecta a bancos reais, não pede credenciais e não mantém
> conexão MCP ativa.

## Funcionalidades

- Painel financeiro com saldo líquido, ativos, dívidas e saídas totais
- Contas e saldos, separados entre ativos e dívidas
- Histórico das 49 transações, com filtro de saídas e entradas
- Gráficos interativos de categorias
- Análise de padrões financeiros e sugestões de organização
- Chat em português do Brasil, com perguntas rápidas e respostas locais

## Dados

14 contas e 49 transações fictícias do Sandbox da Plaid, em `src/data/plaid-sandbox.json`:
US$ 86.541,74 em ativos, US$ 163.705,89 em dívidas, US$ 33.448,38 em saídas e US$ 1.516,88 em
entradas. As saídas se dividem em transferências (US$ 20.550,00), pagamentos de empréstimos
(US$ 6.310,50), alimentação e bebidas (US$ 1.548,99) e outras categorias (US$ 5.038,89).

A origem não traz a categoria de cada transação nem o vínculo entre transações e contas, e o
aplicativo não infere esses dados.

## Como rodar

```bash
bun install
bun run dev     # http://localhost:8080
bun run test    # testes
bun run build   # versão de produção
```

## Estrutura

```text
src/data/plaid-sandbox.json  dados fictícios do Sandbox da Plaid
src/lib/finance-data.ts   leitura dos dados, totais e formatação
src/lib/assistant.ts      respostas locais do assistente
src/components/           menu, marca, gráficos e peças do chat
src/routes/               páginas: /, /contas, /transacoes, /analise, /assistente
openspec/                 documentação OpenSpec
```

## Segurança

- Nenhuma chave de API, access token ou credencial no código.
- Nenhum serviço pago ou API externa é necessário para o aplicativo funcionar.

## Origem dos dados

A integração MCP com Pluggy e Plaid foi testada separadamente pelo Codex. As consultas
financeiras foram feitas diretamente na API Sandbox da Plaid via Python.

## Documentação

- [openspec/project.md](openspec/project.md)
- [openspec/changes/smartbank-ai/proposal.md](openspec/changes/smartbank-ai/proposal.md)
- [openspec/changes/smartbank-ai/design.md](openspec/changes/smartbank-ai/design.md)
- [openspec/changes/smartbank-ai/tasks.md](openspec/changes/smartbank-ai/tasks.md)
## 🚀 Aplicação publicada

- [SmartBank AI — Lovable](https://smartbank-ai.lovable.app/)
- [Protótipo inicial — GitHub Pages](https://wagnxfps.github.io/smartbank-ai-mcp/)
- [Repositório do protótipo inicial](https://github.com/wagnxfps/smartbank-ai-mcp)

## Resultados obtidos

- Conexão MCP Pluggy: 37 ferramentas disponíveis.
- Conexão MCP Plaid: 4 ferramentas disponíveis.
- Criação de Item bancário fictício no Sandbox.
- Consulta de 14 contas bancárias.
- Consulta de 49 transações.
- Identificação de padrões financeiros.
- Desenvolvimento e publicação da aplicação no Lovable.

As consultas financeiras foram realizadas diretamente pela API Sandbox da Plaid via Python, devido às limitações do servidor MCP instalado. O assistente utiliza respostas locais.
