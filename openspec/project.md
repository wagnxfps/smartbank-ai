# SmartBank AI

## Propósito

Aplicação web de assistência financeira inteligente para consulta de contas bancárias, saldos,
transações e análise de padrões financeiros. Faz parte de um desafio educacional da DIO sobre
inteligência artificial, Open Finance e Model Context Protocol (MCP).

## Público

Estudantes e avaliadores do desafio, que precisam ver um painel financeiro e um assistente
funcionando com dados de demonstração.

## Stack

- React 19 + TypeScript (TanStack Start, roteamento por arquivos)
- Tailwind CSS v4, com tokens semânticos em `src/styles.css`
- Recharts para gráficos
- AI Elements para a interface do chat
- Vitest para testes

## Convenções

- Interface e respostas em português do Brasil.
- Valores monetários em centavos inteiros, exibidos como `US$ 33.448,38`.
- Todos os números vêm de `src/data/plaid-sandbox.json`, lidos por `src/lib/finance-data.ts`;
  nada é estimado, inferido ou inventado.
- Tema escuro único, com destaques em verde esmeralda.

## Restrições

- Ambiente identificado como Sandbox, com dados fictícios, em todas as telas.
- Nenhuma credencial bancária real é solicitada.
- Nenhuma chave de API ou access token no código.
- Sem conexão MCP ativa no aplicativo, e a interface diz isso claramente.
- Respostas do assistente são locais, sem serviços pagos ou APIs externas.

## Origem dos dados

A integração MCP com Pluggy e Plaid foi testada separadamente pelo Codex. As consultas
financeiras foram feitas diretamente na API Sandbox da Plaid via Python, e a saída (dados
fictícios: 14 contas e 49 transações) está em `src/data/plaid-sandbox.json`.
