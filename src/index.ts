import xirr, {type CashFlow } from "xirr";
import transactions from "./transactions.json" with { type: "json" };

type TxType = "PURCHASE" | "PURCHASE_SIP" | "STAMP_DUTY_TAX" | "REDEMPTION";

const cashflows: CashFlow[] = transactions
  .filter((tx) =>
    ["PURCHASE", "PURCHASE_SIP", "REDEMPTION"].includes(
      tx.type
    )
  )
  .map((tx) => ({
    amount:
      tx.type === "REDEMPTION"
        ? Math.abs(Number(tx.amount))
        : -Math.abs(Number(tx.amount)),
    when: new Date(tx.date),
  }));

// Add today's portfolio values as redemption
cashflows.push({
  amount: 1000000,
  when: new Date()
});

// console.log("Cashflows:", cashflows);

console.log("XIRR:", (xirr(cashflows) * 100).toFixed(2) + "%");
