// src/types/xirr.d.ts
declare module "xirr" {
  export interface CashFlow {
    amount: number;
    when: Date;
  }

  export interface Options {
    guess?: number;
  }

  function xirr(transactions: CashFlow[], options?: Options): number; // returns the IRR as a decimal (e.g. 0.15 = 15%)
  export default xirr;
}
