import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, Info } from "lucide-react";

import { Page, PageHeader } from "@/components/app-shell";
import {
  TOTAL_OUTFLOW_CENTS,
  TOTAL_TRANSACTIONS,
  firstDate,
  formatDate,
  formatMonth,
  formatShare,
  formatUSD,
  inflowCents,
  inflowTransactions,
  lastDate,
  outflowKindLabel,
  outflowTransactions,
  outflows,
  transactions,
  type Direction,
} from "@/lib/finance-data";
import { cn } from "@/lib/utils";

const filters: Array<{ value: Direction; label: string }> = [
  { value: "saida", label: "Saídas" },
  { value: "entrada", label: "Entradas" },
];

export const Route = createFileRoute("/transacoes")({
  validateSearch: (search: Record<string, unknown>): { tipo?: Direction } => {
    const tipo = search["tipo"];
    return tipo === "saida" || tipo === "entrada" ? { tipo } : {};
  },
  head: () => ({
    meta: [
      { title: "Transações | SmartBank AI" },
      {
        name: "description",
        content:
          "Histórico das 49 transações fictícias do Sandbox da Plaid, com saídas, entradas e totais por categoria.",
      },
      { property: "og:title", content: "Transações | SmartBank AI" },
      {
        property: "og:description",
        content:
          "Histórico das 49 transações fictícias do Sandbox da Plaid, com saídas, entradas e totais por categoria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TransactionsPage,
});

function TransactionsPage() {
  const { tipo } = Route.useSearch();
  const rows = tipo ? transactions.filter((t) => t.direction === tipo) : transactions;
  const months = [...new Set(rows.map((t) => t.date.slice(0, 7)))];
  const chip =
    "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap";
  const on = "border-primary bg-primary text-primary-foreground";
  const off = "border-border text-muted-foreground hover:text-foreground";

  return (
    <Page>
      <PageHeader
        eyebrow="Transações"
        title="Histórico de transações"
        description={`${TOTAL_TRANSACTIONS} transações fictícias entre ${formatDate(firstDate)} e ${formatDate(lastDate)}.`}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="panel p-5">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowUpRight className="size-4 text-chart-2" /> Saídas ({outflowTransactions.length})
          </p>
          <p className="money mt-2 text-2xl font-semibold">{formatUSD(TOTAL_OUTFLOW_CENTS)}</p>
        </div>
        <div className="panel p-5">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowDownLeft className="size-4 text-primary" /> Entradas ({inflowTransactions.length})
          </p>
          <p className="money mt-2 text-2xl font-semibold text-primary">{formatUSD(inflowCents)}</p>
        </div>
      </div>

      <nav aria-label="Filtrar transações" className="flex gap-2 overflow-x-auto pb-1">
        <Link to="/transacoes" search={{}} className={cn(chip, tipo ? off : on)}>
          Todas
        </Link>
        {filters.map((filter) => (
          <Link
            key={filter.value}
            to="/transacoes"
            search={{ tipo: filter.value }}
            className={cn(chip, tipo === filter.value ? on : off)}
          >
            {filter.label}
          </Link>
        ))}
      </nav>

      <p className="text-sm text-muted-foreground" data-testid="tx-count">
        {rows.length} transações
      </p>

      {months.map((month) => (
        <section key={month} className="panel overflow-hidden">
          <h2 className="border-b border-border bg-muted/40 px-5 py-3 text-sm font-semibold capitalize">
            {formatMonth(month)}
          </h2>
          <ul className="divide-y divide-border">
            {rows
              .filter((t) => t.date.startsWith(month))
              .map((transaction) => {
                const isIn = transaction.direction === "entrada";
                return (
                  <li
                    key={transaction.id}
                    data-testid="tx-row"
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5"
                  >
                    <span
                      className={cn(
                        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl",
                        isIn ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground",
                      )}
                    >
                      {isIn ? (
                        <ArrowDownLeft className="size-4" />
                      ) : (
                        <ArrowUpRight className="size-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{transaction.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(transaction.date)} · {isIn ? "Entrada" : "Saída"}
                      </p>
                    </div>
                    <p className={cn("money text-sm font-semibold", isIn && "text-primary")}>
                      {isIn ? "+ " : "- "}
                      {formatUSD(transaction.cents)}
                    </p>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Saídas por categoria</h2>
        <p className="text-sm text-muted-foreground">Totais informados no resumo do Sandbox.</p>
        <ul className="mt-4 divide-y divide-border">
          {outflows.map((category) => (
            <li
              key={category.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3"
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{category.label}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {outflowKindLabel[category.kind]}
                </p>
              </div>
              <p className="money text-right text-sm font-semibold">
                {formatUSD(category.cents)}
                <span className="block text-xs font-normal text-muted-foreground">
                  {formatShare(category.cents)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <p className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />A origem não informa a categoria de
        cada transação nem a conta a que ela pertence, por isso esses dados não aparecem na lista.
        Valores positivos na origem são saídas, inclusive transferências.
      </p>
    </Page>
  );
}
