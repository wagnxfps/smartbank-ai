import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb, TrendingUp } from "lucide-react";

import { Page, PageHeader } from "@/components/app-shell";
import { MonthlyBars, OutflowBars } from "@/components/outflow-charts";
import {
  accounts,
  accountsOfType,
  assetsCents,
  debtsCents,
  formatShare,
  formatUSD,
  monthlyTotals,
  outflowByKind,
  outflowsByDescription,
  totalOfType,
} from "@/lib/finance-data";

export const Route = createFileRoute("/analise")({
  head: () => ({
    meta: [
      { title: "Análise | SmartBank AI" },
      {
        name: "description",
        content:
          "Padrões financeiros e sugestões de organização com base nos dados fictícios do Sandbox da Plaid.",
      },
      { property: "og:title", content: "Análise | SmartBank AI" },
      {
        property: "og:description",
        content:
          "Padrões financeiros e sugestões de organização com base nos dados fictícios do Sandbox da Plaid.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AnalysisPage,
});

function AnalysisPage() {
  const transfers = outflowByKind("transferencia");
  const loans = outflowByKind("divida");
  const food = outflowByKind("consumo");
  const other = outflowByKind("outras");
  const checking = accounts.find((account) => account.name === "Plaid Checking")?.cents ?? 0;
  const fullMonths = monthlyTotals.filter((month) => month.outCents > 0);
  const topDescriptions = outflowsByDescription.slice(0, 6);
  const topMax = topDescriptions[0]?.cents ?? 1;

  const patterns = [
    {
      title: "Transferências dominam as saídas",
      text: `${formatUSD(transfers)}, ou ${formatShare(transfers)} do total. É dinheiro movimentado, não gasto de consumo.`,
    },
    {
      title: "Dívidas pesam mais que o consumo",
      text: `${formatUSD(loans)} em pagamentos de empréstimos (${formatShare(loans)}), contra ${formatUSD(food)} em alimentação e bebidas (${formatShare(food)}).`,
    },
    {
      title: "Saídas mensais",
      text: fullMonths.map((m) => `${m.label}: ${formatUSD(m.outCents)}`).join(" · "),
    },
    {
      title: "Dívidas maiores que ativos",
      text: `${formatUSD(debtsCents)} em dívidas contra ${formatUSD(assetsCents)} em ativos.`,
    },
  ];

  const tips = [
    {
      title: "Comece pelos cartões de crédito",
      text: `O saldo devedor é de ${formatUSD(totalOfType("credit"))}, e há ${formatUSD(totalOfType("depository"))} em contas de depósito.`,
    },
    {
      title: "Mapeie os empréstimos",
      text: `São ${accountsOfType("loan").length} contratos somando ${formatUSD(totalOfType("loan"))}. Juros e prazos não estão nos dados.`,
    },
    {
      title: "Identifique o destino das transferências",
      text: "Separe o que é investimento, reserva ou pagamento a terceiros.",
    },
    {
      title: "Reforce a conta corrente",
      text: `A Plaid Checking tem ${formatUSD(checking)}; uma reserva para o dia a dia evita recorrer ao crédito.`,
    },
    {
      title: "Detalhe as outras categorias",
      text: `${formatUSD(other)} estão sem classificação.`,
    },
  ];

  return (
    <Page>
      <PageHeader
        eyebrow="Análise"
        title="Padrões e sugestões"
        description="Leitura dos dados fictícios do Sandbox, separando transferências, dívidas e consumo."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="text-lg font-semibold">Movimentação por mês</h2>
          <p className="mb-4 text-sm text-muted-foreground">Saídas e entradas, em dólares.</p>
          <MonthlyBars />
        </section>
        <section className="panel p-6">
          <h2 className="text-lg font-semibold">Saídas por categoria</h2>
          <p className="mb-4 text-sm text-muted-foreground">Totais do resumo, em dólares.</p>
          <OutflowBars />
        </section>
      </div>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Maiores saídas por descrição</h2>
        <p className="text-sm text-muted-foreground">
          Lançamentos agrupados pelo texto exato da transação.
        </p>
        <ul className="mt-5 space-y-4">
          {topDescriptions.map((item) => (
            <li key={item.name}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                <span className="truncate font-medium">{item.name}</span>
                <span className="money text-muted-foreground">{formatUSD(item.cents)}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-primary"
                  style={{ width: `${(item.cents / topMax) * 100}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{item.count} lançamentos</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp className="size-5 text-primary" /> Padrões financeiros
          </h2>
          <ol className="mt-5 space-y-5">
            {patterns.map((pattern, index) => (
              <li key={pattern.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="money flex size-8 items-center justify-center rounded-lg bg-primary/15 text-sm font-semibold text-primary">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{pattern.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{pattern.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Lightbulb className="size-5 text-warning" /> Sugestões de organização
          </h2>
          <ul className="mt-5 space-y-3">
            {tips.map((tip) => (
              <li key={tip.title} className="rounded-xl border border-border bg-background/50 p-4">
                <p className="font-semibold">{tip.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{tip.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Sugestões gerais de organização, não uma recomendação financeira personalizada.
          </p>
        </section>
      </div>
    </Page>
  );
}
