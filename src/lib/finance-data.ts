// Fictitious data from the Plaid Sandbox, loaded from src/data/plaid-sandbox.json.
// Amounts become integer cents so sums stay exact. Nothing here is estimated or inferred:
// the file has no per-transaction category and no link between transactions and accounts.
import raw from "@/data/plaid-sandbox.json";

export type AccountType = "depository" | "investment" | "credit" | "loan";
export type AccountKind = "ativo" | "divida";

export type Account = {
  id: string;
  name: string;
  type: AccountType;
  kind: AccountKind;
  cents: number;
  availableCents: number | null;
};

export type Direction = "saida" | "entrada";

export type Transaction = {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  cents: number; // always positive; see direction
  direction: Direction;
};

export type OutflowKind = "transferencia" | "divida" | "consumo" | "outras";

export type OutflowCategory = {
  id: string;
  label: string;
  kind: OutflowKind;
  cents: number;
  color: string;
  note: string;
};

const toCents = (value: number) => Math.round(value * 100);
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const accountTypes: AccountType[] = ["depository", "investment", "credit", "loan"];
const asAccountType = (value: string): AccountType =>
  accountTypes.find((type) => type === value) ?? "depository";

export const accountTypeLabel: Record<AccountType, string> = {
  depository: "Contas de depósito",
  investment: "Investimentos",
  credit: "Cartões de crédito",
  loan: "Empréstimos",
};

export const accounts: Account[] = raw.accounts.map((account, index) => {
  const type = asAccountType(account.type);
  return {
    id: `acc-${index}`,
    name: account.name,
    type,
    kind: type === "credit" || type === "loan" ? "divida" : "ativo",
    cents: toCents(account.balances.current),
    availableCents:
      account.balances.available === null ? null : toCents(account.balances.available),
  };
});

// In the source, positive amounts are outflows (transfers included) and negative are inflows.
export const transactions: Transaction[] = raw.transactions
  .map((transaction, index) => ({
    id: `tx-${index}`,
    date: transaction.date,
    name: transaction.name,
    cents: Math.abs(toCents(transaction.amount)),
    direction: (transaction.amount >= 0 ? "saida" : "entrada") as Direction,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

const categoryMeta: Record<string, Omit<OutflowCategory, "cents">> = {
  TRANSFER_OUT: {
    id: "transfers",
    label: "Transferências",
    kind: "transferencia",
    color: "var(--chart-1)",
    note: "Movimentação de dinheiro, não é despesa de consumo.",
  },
  LOAN_PAYMENTS: {
    id: "loans",
    label: "Pagamentos de empréstimos",
    kind: "divida",
    color: "var(--chart-2)",
    note: "Pagamento de dívidas.",
  },
  FOOD_AND_DRINK: {
    id: "food",
    label: "Alimentação e bebidas",
    kind: "consumo",
    color: "var(--chart-3)",
    note: "Despesa de consumo.",
  },
  OTHER_AGGREGATE: {
    id: "other",
    label: "Outras categorias",
    kind: "outras",
    color: "var(--chart-4)",
    note: "Demais saídas, sem detalhamento na origem.",
  },
};

export const outflows: OutflowCategory[] = raw.summary.category_totals.flatMap((entry) => {
  const meta = categoryMeta[entry.category];
  return meta ? [{ ...meta, cents: toCents(entry.amount) }] : [];
});

export const outflowKindLabel: Record<OutflowKind, string> = {
  transferencia: "Transferência",
  divida: "Pagamento de dívida",
  consumo: "Despesa de consumo",
  outras: "Outras saídas",
};

export const quickQuestions = [
  "Qual é meu saldo?",
  "Quais são minhas principais despesas?",
  "Quais são meus padrões de gastos?",
  "Como posso organizar minhas finanças?",
  "Quais contas bancárias estão disponíveis?",
] as const;

export const TOTAL_ACCOUNTS = raw.summary.account_count;
export const TOTAL_TRANSACTIONS = raw.summary.transaction_count;
export const TOTAL_OUTFLOW_CENTS = toCents(raw.summary.positive_outflows);

export const assetAccounts = accounts.filter((account) => account.kind === "ativo");
export const debtAccounts = accounts.filter((account) => account.kind === "divida");
export const assetsCents = sum(assetAccounts.map((account) => account.cents));
export const debtsCents = sum(debtAccounts.map((account) => account.cents));
export const netCents = assetsCents - debtsCents;

export const accountsOfType = (type: AccountType) =>
  accounts.filter((account) => account.type === type);
export const totalOfType = (type: AccountType) =>
  sum(accountsOfType(type).map((account) => account.cents));

export const outflowTransactions = transactions.filter((t) => t.direction === "saida");
export const inflowTransactions = transactions.filter((t) => t.direction === "entrada");
export const transactionOutflowCents = sum(outflowTransactions.map((t) => t.cents));
export const inflowCents = sum(inflowTransactions.map((t) => t.cents));
export const outflowSumCents = sum(outflows.map((category) => category.cents));

export const firstDate = transactions.at(-1)?.date ?? "";
export const lastDate = transactions[0]?.date ?? "";

export function outflowByKind(kind: OutflowKind): number {
  return sum(outflows.filter((category) => category.kind === kind).map((c) => c.cents));
}

export type MonthTotal = { month: string; label: string; outCents: number; inCents: number };

const monthNames = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatMonth(month: string): string {
  const [year, number] = month.split("-");
  return `${monthNames[Number(number) - 1] ?? number}/${year}`;
}

/** Outflows and inflows per calendar month, oldest first. */
export const monthlyTotals: MonthTotal[] = [...new Set(transactions.map((t) => t.date.slice(0, 7)))]
  .sort()
  .map((month) => {
    const inMonth = transactions.filter((t) => t.date.startsWith(month));
    return {
      month,
      label: formatMonth(month),
      outCents: sum(inMonth.filter((t) => t.direction === "saida").map((t) => t.cents)),
      inCents: sum(inMonth.filter((t) => t.direction === "entrada").map((t) => t.cents)),
    };
  });

export type DescriptionTotal = { name: string; count: number; cents: number };

/** Outflows grouped by the description text exactly as it appears in the source. */
export const outflowsByDescription: DescriptionTotal[] = [
  ...new Set(outflowTransactions.map((t) => t.name)),
]
  .map((name) => {
    const matches = outflowTransactions.filter((t) => t.name === name);
    return { name, count: matches.length, cents: sum(matches.map((t) => t.cents)) };
  })
  .sort((a, b) => b.cents - a.cents);

/** "US$ 33.448,38": Brazilian separators, built by hand so server and browser always agree. */
export function formatUSD(cents: number): string {
  const abs = Math.abs(cents);
  const whole = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const decimals = String(abs % 100).padStart(2, "0");
  return `${cents < 0 ? "-" : ""}US$ ${whole},${decimals}`;
}

/** Share of the total outflow, e.g. "61,4%". */
export function formatShare(cents: number, totalCents: number = TOTAL_OUTFLOW_CENTS): string {
  return `${((cents / totalCents) * 100).toFixed(1).replace(".", ",")}%`;
}

/** "2026-11-23" -> "23/11/2026". */
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}
