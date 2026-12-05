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


## Configuração dos servidores MCP

### Pluggy

No Codex CLI, execute:

```powershell
codex.cmd mcp add pluggy --url https://mcp.pluggy.ai/mcp
```

Realize a autorização solicitada e utilize `/mcp` para verificar a conexão.

### Plaid

1. Crie uma conta no portal de desenvolvedores da Plaid.
2. Obtenha o Client ID e o Secret do ambiente Sandbox.
3. Instale o uv no Windows:

```powershell
winget install --id astral-sh.uv -e
```

4. Configure o servidor `mcp-server-plaid` utilizando STDIO e o caminho do uvx.
5. Configure as variáveis de ambiente PLAID_CLIENT_ID, PLAID_SECRET e PLAID_ENV (sandbox).
6. Verifique a conexão utilizando `/mcp` no Codex.

Nunca compartilhe credenciais ou tokens de acesso.

## Cenário escolhido

O SmartBank AI foi desenvolvido para clientes de um banco digital que desejam consultar suas informações financeiras em uma interface de conversa simples e intuitiva.

## Melhorias implementadas

- Dashboard financeiro interativo.
- Separação entre ativos e dívidas.
- Filtros de entradas e saídas.
- Análise de categorias e padrões financeiros.
- Interface responsiva em português.
- Integração de 14 contas e 49 transações fictícias do Sandbox.

A especificação inicial foi elaborada no formato OpenSpec. Após a criação da interface no Lovable, os dados demonstrativos foram atualizados com os resultados obtidos pela API Sandbox da Plaid.

## Evidências do projeto

### Conexão dos servidores MCP

![Conexões MCP](evidencias/mcp-conexoes.png)

### Análise financeira do Sandbox

![Análise financeira](evidencias/plaid-analise-financeira.png)

### Dashboard financeiro

![Dashboard](evidencias/lovable-dashboard.png)

### Assistente financeiro em funcionamento

![Assistente](evidencias/lovable-assistente.png)

### Integração Lovable e GitHub

![GitHub](evidencias/lovable-github.png)

## Considerações finais

Projeto desenvolvido para o desafio educacional da DIO, aplicando conceitos de inteligência artificial, MCP, Open Finance, APIs, Python e desenvolvimento web com Lovable.

O aplicativo utiliza dados fictícios e respostas locais, sem conexão bancária em tempo real.

Desenvolvido por Wagner Alves.
