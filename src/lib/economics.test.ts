import { describe, expect, it } from "vitest";

import { calculate, DEMO_INPUTS, scalingRows } from "./economics";

describe("calculate demo-rækken", () => {
  const result = calculate(DEMO_INPUTS);

  it("udleder funnel og P&L", () => {
    expect(result.leads).toBe(50);
    expect(result.customers).toBe(32.5);
    expect(result.revenue).toBe(48750);
    expect(result.otherCosts).toBe(0);
    expect(result.variable).toBe(4875);
    expect(result.totalCosts).toBe(10875);
    expect(result.profit).toBe(37875);
  });

  it("udleder KPI'er", () => {
    expect(result.roas).toBe(8.125);
    expect(result.cac).toBeCloseTo(334.6153846154, 8);
    expect(result.revenuePerLead).toBe(975);
    expect(result.variablePerLead).toBe(97.5);
    expect(result.dbPerLead).toBe(877.5);
    expect(result.dbGrad).toBeCloseTo(0.9, 10);
  });

  it("udleder break-even", () => {
    expect(result.maxLeadPrice).toBe(877.5);
    expect(result.breakEvenLeads).toBeCloseTo(6.8376068376, 8);
    expect(result.safetyMargin).toBeCloseTo(0.8632478632, 8);
    expect(result.breakEvenKroner).toBeCloseTo(6666.666666667, 6);
    expect(result.breakEvenCloseRate).toBeCloseTo(0.08888888889, 8);
    expect(result.aboveBreakEven).toBe(true);
  });

  it("lægger andre udgifter oven i marketingomkostningen", () => {
    const withOther = calculate({ ...DEMO_INPUTS, otherCosts: 5000 });
    expect(withOther.totalCosts).toBe(15875);
    expect(withOther.profit).toBe(32875);
    expect(withOther.breakEvenCloseRate).toBeCloseTo(0.16296296296, 8);
  });
});

describe("scalingRows", () => {
  it("skalerer budget og holder andre udgifter fast", () => {
    const [first, , current] = scalingRows({ ...DEMO_INPUTS, otherCosts: 2000 });

    expect(first.budget).toBe(4000);
    expect(first.otherCosts).toBe(2000);
    expect(first.revenue).toBe(32500);
    expect(first.totalCosts).toBeCloseTo(9250, 6);
    expect(current.isCurrent).toBe(true);
    expect(current.budget).toBe(6000);
    expect(current.otherCosts).toBe(2000);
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
  });
});
