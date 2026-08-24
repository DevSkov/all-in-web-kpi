import { describe, expect, it } from "vitest";

import { calculate, DEMO_INPUTS, scalingRows } from "./economics";

describe("calculate demo-rækken", () => {
  const result = calculate(DEMO_INPUTS);

  it("udleder funnel og P&L", () => {
    expect(result.leads).toBe(50);
    expect(result.customers).toBe(32.5);
    expect(result.revenue).toBe(48750);
    expect(result.fee).toBe(5000);
    expect(result.variable).toBe(4875);
    expect(result.totalCosts).toBe(15875);
    expect(result.profit).toBe(32875);
  });

  it("udleder KPI'er", () => {
    expect(result.roas).toBe(8.125);
    expect(result.cac).toBeCloseTo(488.4615384615, 8);
    expect(result.revenuePerLead).toBe(975);
    expect(result.variablePerLead).toBe(197.5);
    expect(result.dbPerLead).toBe(777.5);
    expect(result.dbGrad).toBeCloseTo(0.7974358974358974, 10);
    expect(result.metaPerCustomer).toBeCloseTo(184.6153846154, 8);
    expect(result.feePerCustomer).toBeCloseTo(153.8461538462, 8);
    expect(result.profitPerCustomer).toBeCloseTo(1011.5384615385, 8);
    expect(result.dbPerCustomer).toBeCloseTo(1196.1538461538, 8);
  });

  it("udleder break-even", () => {
    expect(result.maxLeadPrice).toBe(777.5);
    expect(result.breakEvenLeads).toBeCloseTo(7.717041801, 8);
    expect(result.safetyMargin).toBeCloseTo(0.8456591639, 8);
    expect(result.breakEvenKroner).toBeCloseTo(7524.115755627, 6);
    expect(result.breakEvenCloseRate).toBeCloseTo(0.16296296296, 8);
    expect(result.aboveBreakEven).toBe(true);
  });
});

describe("scalingRows", () => {
  it("skalerer Meta-budget og All-in-Web honorar med leads", () => {
    const [first, , current] = scalingRows(DEMO_INPUTS);

    expect(first.budget).toBe(4000);
    expect(first.fee).toBeCloseTo(3333.3333333333, 6);
    expect(first.revenue).toBe(32500);
    expect(first.totalCosts).toBeCloseTo(10583.3333333333, 6);
    expect(first.profit).toBeCloseTo(21916.6666666667, 6);
    expect(current.isCurrent).toBe(true);
    expect(current.budget).toBe(6000);
    expect(current.fee).toBe(5000);
    expect(current.profit).toBe(32875);
  });
});

describe("guards", () => {
  it("returnerer null i stedet for Infinity", () => {
    const result = calculate({
      ...DEMO_INPUTS,
      leadPrice: 0,
      aov: 150,
      costPerCustomer: 150,
    });

    expect(result.leads).toBeNull();
    expect(result.roas).not.toBe(Number.POSITIVE_INFINITY);
    expect(result.breakEvenCloseRate).toBeNull();
    expect(result.metaPerCustomer).toBe(0);
    expect(result.profitPerCustomer).not.toBe(Number.POSITIVE_INFINITY);
  });

  it("returnerer null per kunde når lukkeraten er 0", () => {
    const result = calculate({
      ...DEMO_INPUTS,
      closeRate: 0,
    });

    expect(result.metaPerCustomer).toBeNull();
    expect(result.feePerCustomer).toBeNull();
    expect(result.profitPerCustomer).toBeNull();
    expect(result.dbPerCustomer).toBeNull();
  });
});
