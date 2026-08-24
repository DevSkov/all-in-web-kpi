import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { calculate, DEMO_INPUTS, scalingRows } from "./economics.ts";

describe("calculate demo-rækken", () => {
  const result = calculate(DEMO_INPUTS);

  it("udleder funnel og P&L", () => {
    assert.equal(result.leads, 50);
    assert.equal(result.customers, 32.5);
    assert.equal(result.revenue, 48750);
    assert.equal(result.fee, 5000);
    assert.equal(result.variable, 4875);
    assert.equal(result.totalCosts, 15875);
    assert.equal(result.profit, 32875);
  });

  it("udleder KPI'er", () => {
    assert.equal(result.roas, 8.125);
    assert.ok(result.cac != null);
    assert.ok(Math.abs((result.cac ?? 0) - 488.4615384615) < 1e-8);
    assert.equal(result.revenuePerLead, 975);
    assert.equal(result.variablePerLead, 197.5);
    assert.equal(result.dbPerLead, 777.5);
    assert.ok(result.dbGrad != null);
    assert.ok(Math.abs((result.dbGrad ?? 0) - 0.7974358974358974) < 1e-10);
    assert.ok(result.metaPerCustomer != null);
    assert.ok(Math.abs((result.metaPerCustomer ?? 0) - 184.6153846154) < 1e-8);
    assert.ok(result.feePerCustomer != null);
    assert.ok(Math.abs((result.feePerCustomer ?? 0) - 153.8461538462) < 1e-8);
    assert.ok(result.profitPerCustomer != null);
    assert.ok(Math.abs((result.profitPerCustomer ?? 0) - 1011.5384615385) < 1e-8);
    assert.ok(result.dbPerCustomer != null);
    assert.ok(Math.abs((result.dbPerCustomer ?? 0) - 1196.1538461538) < 1e-8);
  });

  it("udleder break-even", () => {
    assert.equal(result.maxLeadPrice, 777.5);
    assert.ok(result.breakEvenLeads != null);
    assert.ok(Math.abs((result.breakEvenLeads ?? 0) - 7.717041801) < 1e-8);
    assert.ok(result.safetyMargin != null);
    assert.ok(Math.abs((result.safetyMargin ?? 0) - 0.8456591639) < 1e-8);
    assert.ok(result.breakEvenKroner != null);
    assert.ok(Math.abs((result.breakEvenKroner ?? 0) - 7524.115755627) < 1e-6);
    assert.ok(result.breakEvenCloseRate != null);
    assert.ok(Math.abs((result.breakEvenCloseRate ?? 0) - 0.16296296296) < 1e-8);
    assert.equal(result.aboveBreakEven, true);
  });
});

describe("scalingRows", () => {
  it("skalerer Meta-budget og All-in-Web honorar med leads", () => {
    const [first, , current] = scalingRows(DEMO_INPUTS);

    assert.equal(first.budget, 4000);
    assert.ok(first.fee != null);
    assert.ok(Math.abs((first.fee ?? 0) - 3333.3333333333) < 1e-6);
    assert.equal(first.revenue, 32500);
    assert.ok(first.totalCosts != null);
    assert.ok(Math.abs((first.totalCosts ?? 0) - 10583.3333333333) < 1e-6);
    assert.ok(first.profit != null);
    assert.ok(Math.abs((first.profit ?? 0) - 21916.6666666667) < 1e-6);
    assert.equal(current.isCurrent, true);
    assert.equal(current.budget, 6000);
    assert.equal(current.fee, 5000);
    assert.equal(current.profit, 32875);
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
    assert.equal(result.metaPerCustomer, 0);
    assert.notEqual(result.profitPerCustomer, Number.POSITIVE_INFINITY);
  });

  it("returnerer null per kunde når lukkeraten er 0", () => {
    const result = calculate({
      ...DEMO_INPUTS,
      closeRate: 0,
    });

    assert.equal(result.metaPerCustomer, null);
    assert.equal(result.feePerCustomer, null);
    assert.equal(result.profitPerCustomer, null);
    assert.equal(result.dbPerCustomer, null);
  });
});
