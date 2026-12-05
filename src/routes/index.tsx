import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  MessagesSquare,
  PiggyBank,
  Receipt,
} from "lucide-react";

import { Page, PageHeader } from "@/components/app-shell";
import { OutflowDonut } from "@/components/outflow-charts";
import {
  TOTAL_ACCOUNTS,
  TOTAL_OUTFLOW_CENTS,
  TOTAL_TRANSACTIONS,
  assetAccounts,
  assetsCents,
  debtAccounts,
  debtsCents,
  formatDate,
  formatShare,
  formatUSD,
  inflowCents,
  inflowTransactions,
  netCents,
  outflowByKind,
  outflowTransactions,
  quickQuestions,
  transactions,
} from "@/lib/finance-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel | SmartBank AI" },
      {
        name: "description",
        content:
          "Visão geral das contas, saldos e saídas financeiras do SmartBank AI em ambiente Sandbox.",
      },
      { property: "og:title", content: "Painel | SmartBank AI" },
      {
        property: "og:description",
        content:
          "Visão geral das contas, saldos e saídas financeiras do SmartBank AI em ambiente Sandbox.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const stats = [
    {
      label: "Ativos",
      value: formatUSD(assetsCents),
      hint: `${assetAccounts.length} contas`,
      icon: PiggyBank,
    },
    {
      label: "Dívidas",
      value: formatUSD(debtsCents),
      hint: `${debtAccounts.length} contas`,
      icon: CreditCard,
    },
    {
      label: "Saídas",
      value: formatUSD(TOTAL_OUTFLOW_CENTS),
      hint: `${outflowTransactions.length} lançamentos`,
      icon: Receipt,
    },
    {
      label: "Entradas",
      value: formatUSD(inflowCents),
      hint: `${inflowTransactions.length} lançamentos`,
      icon: ArrowDownLeft,
    },
  ];
  const recent = transactions.slice(0, 6);

  const split = [
    { label: "Transferências", cents: outflowByKind("transferencia"), color: "var(--chart-1)" },
    { label: "Pagamento de dívidas", cents: outflowByKind("divida"), color: "var(--chart-2)" },
    { label: "Despesas de consumo", cents: outflowByKind("consumo"), color: "var(--chart-3)" },
    { label: "Outras saídas", cents: outflowByKind("outras"), color: "var(--chart-4)" },
  ];

  return (
    <Page>
      <PageHeader
        eyebrow="Painel"
        title="Sua visão financeira"
        description={`${TOTAL_ACCOUNTS} contas e ${TOTAL_TRANSACTIONS} transações fictícias, obtidas na API Sandbox da Plaid.`}
      />

      <section className="panel-glow grid gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Saldo líquido das {TOTAL_ACCOUNTS} contas</p>
          <p className="money mt-2 text-4xl font-semibold sm:text-5xl">{formatUSD(netCents)}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {formatUSD(assetsCents)} em ativos menos {formatUSD(debtsCents)} em dívidas.
          </p>
        </div>
        <Link
          to="/assistente"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <MessagesSquare className="size-4" />
          Perguntar ao assistente
        </Link>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div key={label} className="panel min-w-0 p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm text-muted-foreground">{label}</p>
              <Icon className="size-4 shrink-0 text-primary" />
            </div>
            <p className="money mt-3 text-lg font-semibold sm:text-xl 2xl:text-2xl">{value}</p>
            <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="panel p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-semibold">Categorias de saídas</h2>
              <p className="text-sm text-muted-foreground">
                Passe o cursor ou toque para destacar.
              </p>
            </div>
            <Link
              to="/transacoes"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Ver transações <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <OutflowDonut />
        </div>

        <div className="panel p-6">
          <h2 className="text-lg font-semibold">O que é gasto de verdade</h2>
          <p className="text-sm text-muted-foreground">
            Nem toda saída é despesa. Veja como o total se divide.
          </p>
          <ul className="mt-6 space-y-5">
            {split.map((item) => (
              <li key={item.label}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate font-medium">{item.label}</span>
                  <span className="money shrink-0 text-muted-foreground">
                    {formatUSD(item.cents)}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.cents / TOTAL_OUTFLOW_CENTS) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatShare(item.cents)} das saídas
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Transações recentes</h2>
          <Link
            to="/transacoes"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Ver todas <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-border">
          {recent.map((transaction) => (
            <li
              key={transaction.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{transaction.name}</p>
                <p className="text-xs text-muted-foreground">{formatDate(transaction.date)}</p>
              </div>
              <p
                className={`money text-sm font-semibold ${transaction.direction === "entrada" ? "text-primary" : ""}`}
              >
                {transaction.direction === "entrada" ? "+ " : "- "}
                {formatUSD(transaction.cents)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Perguntas rápidas</h2>
        <p className="text-sm text-muted-foreground">Toque para abrir a resposta no assistente.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quickQuestions.map((question) => (
            <Link
              key={question}
              to="/assistente"
              search={{ q: question }}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-background/50 px-4 py-3.5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <span className="min-w-0">{question}</span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </Page>
  );
}
