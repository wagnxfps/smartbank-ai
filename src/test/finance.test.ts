import { describe, expect, it } from "vitest";

import { answerQuestion } from "@/lib/assistant";
import {
  TOTAL_ACCOUNTS,
  TOTAL_OUTFLOW_CENTS,
  TOTAL_TRANSACTIONS,
  accounts,
  assetsCents,
  debtsCents,
  formatUSD,
  inflowCents,
  netCents,
  outflowByKind,
  outflowSumCents,
  totalOfType,
  transactionOutflowCents,
  transactions,
} from "@/lib/finance-data";

describe("Plaid Sandbox data", () => {
  it("holds exactly the 14 accounts and 49 transactions provided, with no extra records", () => {
    expect(accounts).toHaveLength(14);
    expect(transactions).toHaveLength(49);
    expect(TOTAL_ACCOUNTS).toBe(14);
    expect(TOTAL_TRANSACTIONS).toBe(49);
  });

  it("outflow transactions and category totals both add up to US$ 33.448,38", () => {
    expect(formatUSD(TOTAL_OUTFLOW_CENTS)).toBe("US$ 33.448,38");
    expect(transactionOutflowCents).toBe(TOTAL_OUTFLOW_CENTS);
    expect(outflowSumCents).toBe(TOTAL_OUTFLOW_CENTS);
  });

  it("treats negative amounts as inflows, apart from outflows", () => {
    expect(formatUSD(inflowCents)).toBe("US$ 1.516,88");
  });

  it("keeps assets and debts apart, and credit limits out of assets", () => {
    expect(formatUSD(assetsCents)).toBe("US$ 86.541,74");
    expect(formatUSD(debtsCents)).toBe("US$ 163.705,89");
    expect(formatUSD(netCents)).toBe("-US$ 77.164,15");
    expect(formatUSD(totalOfType("credit"))).toBe("US$ 5.430,00");
  });

  it("separates transfers, debt payments and consumption", () => {
    expect(formatUSD(outflowByKind("transferencia"))).toBe("US$ 20.550,00");
    expect(formatUSD(outflowByKind("divida"))).toBe("US$ 6.310,50");
    expect(formatUSD(outflowByKind("consumo"))).toBe("US$ 1.548,99");
  });
});

describe("assistant", () => {
  it("answers the balance question from the accounts", () => {
    const answer = answerQuestion("Qual é meu saldo?");
    expect(answer).toContain("US$ 86.541,74");
    expect(answer).toContain("US$ 163.705,89");
    expect(answer).toContain("Dados fictícios do Sandbox da Plaid");
  });

  it("lists the main expenses with the given totals", () => {
    const answer = answerQuestion("Quais são minhas principais despesas?");
    expect(answer).toContain("US$ 20.550,00");
    expect(answer).toContain("US$ 33.448,38");
  });

  it("lists every one of the 14 accounts", () => {
    const answer = answerQuestion("Quais contas bancárias estão disponíveis?");
    expect(answer).toContain("14 contas");
    for (const account of accounts) expect(answer).toContain(account.name);
  });

  it("does not invent data for questions outside the Sandbox data", () => {
    expect(answerQuestion("Qual a cotação do bitcoin hoje?")).toContain(
      "Não tenho essa informação",
    );
  });
});
