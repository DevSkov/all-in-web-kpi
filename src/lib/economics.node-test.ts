import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { calculate, DEMO_INPUTS, scalingRows } from "./economics.ts";

describe("calculate demo-rækken", () => {
  const result = calculate(DEMO_INPUTS);

  it("udleder funnel og P&L", () => {
    assert.equal(result.leads, 50);
    assert.equal(result.customers, 32.5);
    assert.equal(result.revenue, 48750);
    assert.equal(result.otherCosts, 0);
    assert.equal(result.variable, 4875);
    assert.equal(result.totalCosts, 10875);
    assert.equal(result.profit, 37875);
  });

  it("udleder KPI'er", () => {
    assert.equal(result.roas, 8.125);
    assert.ok(result.cac != null);
    assert.ok(Math.abs((result.cac ?? 0) - 334.6153846154) < 1e-8);
    assert.equal(result.revenuePerLead, 975);
    assert.equal(result.variablePerLead, 97.5);
    assert.equal(result.dbPerLead, 877.5);
    assert.equal(result.dbGrad, 0.9);
  });

  it("udleder break-even", () => {
    assert.equal(result.maxLeadPrice, 877.5);
    assert.ok(result.breakEvenLeads != null);
    assert.ok(Math.abs((result.breakEvenLeads ?? 0) - 6.8376068376) < 1e-8);
    assert.ok(result.safetyMargin != null);
    assert.ok(Math.abs((result.safetyMargin ?? 0) - 0.8632478632) < 1e-8);
    assert.ok(result.breakEvenKroner != null);
    assert.ok(Math.abs((result.breakEvenKroner ?? 0) - 6666.666666667) < 1e-6);
    assert.ok(result.breakEvenCloseRate != null);
    assert.ok(Math.abs((result.breakEvenCloseRate ?? 0) - 0.08888888889) < 1e-8);
    assert.equal(result.aboveBreakEven, true);
  });

  it("lægger andre udgifter oven i marketingomkostningen", () => {
    const withOther = calculate({ ...DEMO_INPUTS, otherCosts: 5000 });
    assert.equal(withOther.totalCosts, 15875);
    assert.equal(withOther.profit, 32875);
    assert.ok(withOther.breakEvenCloseRate != null);
    assert.ok(Math.abs((withOther.breakEvenCloseRate ?? 0) - 0.16296296296) < 1e-8);
  });
});

describe("scalingRows", () => {
  it("skalerer budget og holder andre udgifter fast", () => {
    const [first, , current] = scalingRows({ ...DEMO_INPUTS, otherCosts: 2000 });

    assert.equal(first.budget, 4000);
    assert.equal(first.otherCosts, 2000);
    assert.equal(first.revenue, 32500);
    assert.ok(first.totalCosts != null);
    assert.ok(Math.abs((first.totalCosts ?? 0) - 9250) < 1e-6);
    assert.equal(current.isCurrent, true);
    assert.equal(current.budget, 6000);
    assert.equal(current.otherCosts, 2000);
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

    assert.equal(result.leads, null);
    assert.notEqual(result.roas, Number.POSITIVE_INFINITY);
    assert.equal(result.breakEvenCloseRate, null);
  });
});
