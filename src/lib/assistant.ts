// Local, rule-based assistant: answers only from the Plaid Sandbox data in finance-data.ts.
import {
  TOTAL_ACCOUNTS,
  TOTAL_OUTFLOW_CENTS,
  TOTAL_TRANSACTIONS,
  accountTypeLabel,
  accounts,
  accountsOfType,
  assetsCents,
  debtsCents,
  firstDate,
  formatDate,
  formatShare,
  formatUSD,
  inflowCents,
  inflowTransactions,
  lastDate,
  monthlyTotals,
  netCents,
  outflowKindLabel,
  outflowTransactions,
  outflows,
  outflowsByDescription,
  totalOfType,
  type AccountType,
} from "./finance-data";

const SANDBOX_NOTE = "_Dados fictícios do Sandbox da Plaid._";

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const byId = (id: string) => outflows.find((category) => category.id === id);
const compact = (lines: string[]) =>
  lines.filter((line, index) => line !== "" || lines[index - 1] !== "").join("\n");

const outflowLines = () =>
  [...outflows]
    .sort((a, b) => b.cents - a.cents)
    .map(
      (c) =>
        `- **${c.label}:** ${formatUSD(c.cents)} (${formatShare(c.cents)}) · ${outflowKindLabel[c.kind].toLowerCase()}`,
    )
    .join("\n");

const typeLine = (type: AccountType) =>
  `- **${accountTypeLabel[type]}** (${accountsOfType(type).length}): ${formatUSD(totalOfType(type))}`;

function balanceAnswer(): string {
  return [
    `Somando as ${TOTAL_ACCOUNTS} contas do Sandbox:`,
    "",
    `**Ativos: ${formatUSD(assetsCents)}**`,
    typeLine("depository"),
    typeLine("investment"),
    "",
    `**Dívidas: ${formatUSD(debtsCents)}**`,
    typeLine("credit"),
    typeLine("loan"),
    "",
    `O saldo líquido é **${formatUSD(netCents)}**: as dívidas superam os ativos.`,
    "",
    "Limites de crédito disponíveis não entram na conta, porque não são dinheiro em conta.",
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function accountsAnswer(): string {
  const types: AccountType[] = ["depository", "investment", "credit", "loan"];
  return [
    `Há **${TOTAL_ACCOUNTS} contas** nos dados do Sandbox:`,
    "",
    ...types.flatMap((type) => [
      `**${accountTypeLabel[type]}**`,
      ...accountsOfType(type).map(
        (a) =>
          `- ${a.name}: ${formatUSD(a.cents)}${a.kind === "divida" ? " de saldo devedor" : ""}`,
      ),
      "",
    ]),
    SANDBOX_NOTE,
  ].join("\n");
}

function expensesAnswer(): string {
  return [
    `As ${outflowTransactions.length} saídas, de ${TOTAL_TRANSACTIONS} transações, somam **${formatUSD(TOTAL_OUTFLOW_CENTS)}**:`,
    "",
    outflowLines(),
    "",
    "Atenção: transferências e pagamentos de empréstimos não são despesas de consumo. A única despesa de consumo identificada é **Alimentação e bebidas**.",
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function patternsAnswer(): string {
  const transfers = byId("transfers");
  const loans = byId("loans");
  const food = byId("food");
  const fullMonths = monthlyTotals.filter((month) => month.outCents > 0);
  const top = outflowsByDescription[0];
  return compact([
    "Padrões que aparecem nos dados:",
    "",
    transfers
      ? `1. **Transferências dominam as saídas:** ${formatUSD(transfers.cents)}, ou ${formatShare(transfers.cents)} do total. É dinheiro movimentado, não gasto de consumo.`
      : "",
    loans && food
      ? `2. **Dívidas pesam mais que o consumo:** ${formatUSD(loans.cents)} em pagamentos de empréstimos (${formatShare(loans.cents)}), contra ${formatUSD(food.cents)} em alimentação e bebidas (${formatShare(food.cents)}).`
      : "",
    `3. **Saídas mensais:** ${fullMonths.map((m) => `${m.label} ${formatUSD(m.outCents)}`).join(", ")}.`,
    top
      ? `4. **Maior saída por descrição:** "${top.name}", ${top.count} lançamentos somando ${formatUSD(top.cents)}.`
      : "",
    `5. **Dívidas maiores que ativos:** ${formatUSD(debtsCents)} contra ${formatUSD(assetsCents)}.`,
    "",
    "A origem não traz a categoria de cada transação, então não classifico lançamentos individuais.",
    "",
    SANDBOX_NOTE,
  ]);
}

function tipsAnswer(): string {
  const transfers = byId("transfers");
  const other = byId("other");
  const checking = accounts.find((account) => account.name === "Plaid Checking");
  return compact([
    "Sugestões com base nos dados do Sandbox:",
    "",
    `1. **Comece pelos cartões de crédito.** O saldo devedor é de ${formatUSD(totalOfType("credit"))}, e há ${formatUSD(totalOfType("depository"))} em contas de depósito.`,
    `2. **Mapeie os empréstimos.** São ${accountsOfType("loan").length} contratos somando ${formatUSD(totalOfType("loan"))}; confira juros e prazos, que não estão nos dados.`,
    transfers
      ? `3. **Identifique o destino das transferências.** São ${formatUSD(transfers.cents)}: separe o que é investimento, reserva ou pagamento a terceiros.`
      : "",
    checking
      ? `4. **Reforce a conta corrente.** A Plaid Checking tem ${formatUSD(checking.cents)}; uma reserva para o dia a dia evita recorrer ao crédito.`
      : "",
    other
      ? `5. **Detalhe as outras categorias.** ${formatUSD(other.cents)} estão sem classificação.`
      : "",
    "",
    "São sugestões gerais de organização, não uma recomendação financeira personalizada.",
    "",
    SANDBOX_NOTE,
  ]);
}

function categoryAnswer(id: string): string {
  const category = byId(id);
  if (!category) return fallbackAnswer();
  return [
    `**${category.label}:** ${formatUSD(category.cents)}, ou ${formatShare(category.cents)} das saídas (${formatUSD(TOTAL_OUTFLOW_CENTS)}).`,
    "",
    category.note,
    "",
    "A origem não informa quais transações pertencem a cada categoria.",
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function debtAnswer(): string {
  const loans = byId("loans");
  return compact([
    `As dívidas somam **${formatUSD(debtsCents)}**:`,
    "",
    ...accounts
      .filter((account) => account.kind === "divida")
      .sort((a, b) => b.cents - a.cents)
      .map((a) => `- **${a.name}:** ${formatUSD(a.cents)}`),
    "",
    loans
      ? `No período, ${formatUSD(loans.cents)} saíram em pagamentos de empréstimos (${formatShare(loans.cents)} das saídas).`
      : "",
    "",
    "Não tenho juros nem prazos dessas dívidas.",
    "",
    SANDBOX_NOTE,
  ]);
}

function transactionsAnswer(): string {
  return [
    `São **${TOTAL_TRANSACTIONS} transações** entre ${formatDate(firstDate)} e ${formatDate(lastDate)}:`,
    "",
    `- **${outflowTransactions.length} saídas:** ${formatUSD(TOTAL_OUTFLOW_CENTS)}`,
    `- **${inflowTransactions.length} entradas:** ${formatUSD(inflowCents)}`,
    "",
    "Maiores saídas por descrição:",
    ...outflowsByDescription
      .slice(0, 5)
      .map((d) => `- ${d.name}: ${formatUSD(d.cents)} em ${d.count} lançamentos`),
    "",
    "A lista completa está na página Transações.",
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function inflowAnswer(): string {
  return [
    `Foram **${inflowTransactions.length} entradas**, somando ${formatUSD(inflowCents)}:`,
    "",
    ...inflowTransactions.map((t) => `- ${formatDate(t.date)} · ${t.name}: ${formatUSD(t.cents)}`),
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function monthlyAnswer(): string {
  return [
    "Movimentação por mês:",
    "",
    ...monthlyTotals.map(
      (m) =>
        `- **${m.label}:** ${formatUSD(m.outCents)} em saídas e ${formatUSD(m.inCents)} em entradas`,
    ),
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function environmentAnswer(): string {
  return [
    "Este aplicativo roda em **ambiente Sandbox**, apenas com dados fictícios.",
    "",
    "- Os números vieram de consultas à API Sandbox da Plaid.",
    "- Não há conexão MCP ativa neste aplicativo, nem ligação com bancos reais.",
    "- Nenhuma credencial bancária é pedida ou armazenada.",
    "- As respostas são geradas localmente, a partir desses dados.",
  ].join("\n");
}

function helpAnswer(): string {
  return [
    "Olá! Sou o assistente do SmartBank AI. Posso responder sobre:",
    "",
    "- Saldos e contas disponíveis",
    "- Principais despesas e categorias",
    "- Padrões de gastos",
    "- Como organizar suas finanças",
    "",
    SANDBOX_NOTE,
  ].join("\n");
}

function fallbackAnswer(): string {
  return [
    "Não tenho essa informação nos dados do Sandbox, e prefiro não inventar.",
    "",
    "Posso ajudar com saldos, contas disponíveis, principais despesas, padrões de gastos e organização financeira.",
  ].join("\n");
}

const rules: Array<{ test: (q: string) => boolean; answer: () => string }> = [
  {
    test: (q) => /conta/.test(q) && /(disponive|quais|lista|banc|quantas)/.test(q),
    answer: accountsAnswer,
  },
  { test: (q) => /(saldo|patrimonio|quanto tenho)/.test(q), answer: balanceAnswer },
  { test: (q) => /padr(ao|oes)/.test(q), answer: patternsAnswer },
  {
    test: (q) => /(organiz|economiz|dica|sugest|planej|melhorar|poupar)/.test(q),
    answer: tipsAnswer,
  },
  { test: (q) => /(entrada|receb|credito recebido|reembolso)/.test(q), answer: inflowAnswer },
  { test: (q) => /(por mes|mensal|mensais|cada mes)/.test(q), answer: monthlyAnswer },
  { test: (q) => /transferenc/.test(q), answer: () => categoryAnswer("transfers") },
  {
    test: (q) => /(emprestimo|divida|cartao|devo|hipoteca|financiamento)/.test(q),
    answer: debtAnswer,
  },
  {
    test: (q) => /(aliment|comida|bebida|restaurante)/.test(q),
    answer: () => categoryAnswer("food"),
  },
  { test: (q) => /(despesa|gasto|saida|categoria)/.test(q), answer: expensesAnswer },
  { test: (q) => /(transac|lancamento|maior)/.test(q), answer: transactionsAnswer },
  {
    test: (q) => /(mcp|plaid|pluggy|sandbox|open finance|conex|dados reais|seguranc)/.test(q),
    answer: environmentAnswer,
  },
  {
    test: (q) => /(\boi\b|\bola\b|bom dia|boa tarde|boa noite|ajuda|o que voce)/.test(q),
    answer: helpAnswer,
  },
];

export function answerQuestion(question: string): string {
  const q = normalize(question);
  const rule = rules.find((candidate) => candidate.test(q));
  return rule ? rule.answer() : fallbackAnswer();
}
