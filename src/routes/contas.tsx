import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, HandCoins, Info, Landmark, TrendingUp, type LucideIcon } from "lucide-react";

import { Page, PageHeader } from "@/components/app-shell";
import {
  TOTAL_ACCOUNTS,
  accountTypeLabel,
  accountsOfType,
  assetsCents,
  debtsCents,
  formatUSD,
  netCents,
  totalOfType,
  type Account,
  type AccountType,
} from "@/lib/finance-data";

export const Route = createFileRoute("/contas")({
  head: () => ({
    meta: [
      { title: "Contas | SmartBank AI" },
      {
        name: "description",
        content: "As 14 contas fictícias do Sandbox da Plaid, separadas entre ativos e dívidas.",
      },
      { property: "og:title", content: "Contas | SmartBank AI" },
      {
        property: "og:description",
        content: "As 14 contas fictícias do Sandbox da Plaid, separadas entre ativos e dívidas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AccountsPage,
});

const icons: Record<AccountType, LucideIcon> = {
  depository: Landmark,
  investment: TrendingUp,
  credit: CreditCard,
  loan: HandCoins,
};

const groups: Array<{ title: string; types: AccountType[] }> = [
  { title: "Ativos", types: ["depository", "investment"] },
  { title: "Dívidas", types: ["credit", "loan"] },
];

function AccountCard({ account }: { account: Account }) {
  const Icon = icons[account.type];
  const isDebt = account.kind === "divida";
  return (
    <li className="panel grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4 sm:p-5">
      <span
        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${isDebt ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary"}`}
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="truncate font-semibold">{account.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {isDebt ? "Saldo devedor" : "Saldo atual"}
          {account.availableCents !== null
            ? ` · ${isDebt ? "limite disponível" : "disponível"} ${formatUSD(account.availableCents)}`
            : ""}
        </p>
      </div>
      <p
        className={`money text-right font-semibold sm:text-lg ${isDebt ? "text-destructive" : ""}`}
      >
        {formatUSD(account.cents)}
      </p>
    </li>
  );
}

function AccountsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Contas"
        title="Contas e saldos"
        description={`${TOTAL_ACCOUNTS} contas fictícias obtidas na API Sandbox da Plaid, separadas entre ativos e dívidas.`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="panel-glow p-6">
          <p className="text-sm text-muted-foreground">Total em ativos</p>
          <p className="money mt-2 text-2xl font-semibold">{formatUSD(assetsCents)}</p>
        </div>
        <div className="panel p-6">
          <p className="text-sm text-muted-foreground">Total em dívidas</p>
          <p className="money mt-2 text-2xl font-semibold text-destructive">
            {formatUSD(debtsCents)}
          </p>
        </div>
        <div className="panel p-6">
          <p className="text-sm text-muted-foreground">Saldo líquido</p>
          <p className="money mt-2 text-2xl font-semibold">{formatUSD(netCents)}</p>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.title} className="space-y-5">
          <h2 className="text-xl font-semibold">{group.title}</h2>
          {group.types.map((type) => (
            <div key={type}>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  {accountTypeLabel[type]} ({accountsOfType(type).length})
                </h3>
                <p className="money text-sm text-muted-foreground">
                  {formatUSD(totalOfType(type))}
                </p>
              </div>
              <ul className="grid gap-3 lg:grid-cols-2">
                {accountsOfType(type).map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}

      <p className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        Limite de crédito disponível não é dinheiro em conta e não entra no total de ativos. Os
        dados são fictícios e vêm do Sandbox da Plaid.
      </p>
    </Page>
  );
}
