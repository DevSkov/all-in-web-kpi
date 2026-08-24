export type Inputs = {
  metaBudget: number;
  leadPrice: number;
  closeRate: number;
  aov: number;
  feePerLead: number;
  costPerCustomer: number;
};

export type Economics = {
  leads: number | null;
  customers: number | null;
  revenue: number | null;
  fee: number | null;
  variable: number | null;
  totalCosts: number | null;
  profit: number | null;
  roas: number | null;
  cac: number | null;
  metaPerCustomer: number | null;
  feePerCustomer: number | null;
  profitPerCustomer: number | null;
  dbPerCustomer: number | null;
  revenuePerLead: number | null;
  variablePerLead: number | null;
  dbPerLead: number | null;
  dbGrad: number | null;
  maxLeadPrice: number | null;
  breakEvenLeads: number | null;
  safetyMargin: number | null;
  breakEvenKroner: number | null;
  breakEvenCloseRate: number | null;
  aboveBreakEven: boolean;
};

export type ScalingRow = Economics & {
  budget: number;
  isCurrent: boolean;
};

export const DEMO_INPUTS: Inputs = {
  metaBudget: 6000,
  leadPrice: 120,
  closeRate: 0.65,
  aov: 1500,
  feePerLead: 100,
  costPerCustomer: 150,
};

export const EMPTY_INPUTS: Inputs = {
  metaBudget: 0,
  leadPrice: 0,
  closeRate: 0,
  aov: 0,
  feePerLead: 0,
  costPerCustomer: 0,
};

const SCALE_FACTORS = [4, 5, 6, 7, 8, 9, 10] as const;

function ratio(numerator: number, denominator: number) {
  if (denominator <= 0 || !Number.isFinite(numerator) || !Number.isFinite(denominator)) {
    return null;
  }

  const value = numerator / denominator;
  return Number.isFinite(value) ? value : null;
}

export function calculate(inputs: Inputs): Economics {
  const { metaBudget: B, leadPrice: P, closeRate: R, aov: AOV, feePerLead: F, costPerCustomer: C } =
    inputs;

  const leads = ratio(B, P);
  const customers = leads == null ? null : leads * R;
  const revenue = customers == null ? null : customers * AOV;
  const fee = leads == null ? null : leads * F;
  const variable = customers == null ? null : customers * C;
  const totalCosts = fee == null || variable == null ? null : B + fee + variable;
  const profit = revenue == null || totalCosts == null ? null : revenue - totalCosts;
  const roas = revenue == null ? null : ratio(revenue, B);
  const cac = customers == null || totalCosts == null ? null : ratio(totalCosts, customers);
  const metaPerCustomer = ratio(P, R);
  const feePerCustomer = ratio(F, R);
  const profitPerCustomer =
    metaPerCustomer == null || feePerCustomer == null || !Number.isFinite(AOV) || !Number.isFinite(C)
      ? null
      : AOV - metaPerCustomer - feePerCustomer - C;
  const dbPerCustomer =
    feePerCustomer == null || !Number.isFinite(AOV) || !Number.isFinite(C)
      ? null
      : AOV - feePerCustomer - C;

  const revenuePerLead = AOV * R;
  const variablePerLead = F + R * C;
  const dbPerLead = revenuePerLead - variablePerLead;
  const dbGrad = ratio(dbPerLead, revenuePerLead);
  const maxLeadPrice = dbPerLead > 0 ? dbPerLead : null;
  const breakEvenLeads = ratio(B, dbPerLead);
  const safetyMargin =
    leads == null || breakEvenLeads == null ? null : ratio(leads - breakEvenLeads, leads);
  const breakEvenKroner =
    breakEvenLeads == null || !Number.isFinite(revenuePerLead)
      ? null
      : breakEvenLeads * revenuePerLead;
  const contributionPerLead = AOV - C;
  const breakEvenCloseRate =
    leads == null ? null : ratio(B + leads * F, leads * contributionPerLead);

  return {
    leads,
    customers,
    revenue,
    fee,
    variable,
    totalCosts,
    profit,
    roas,
    cac,
    metaPerCustomer,
    feePerCustomer,
    profitPerCustomer,
    dbPerCustomer,
    revenuePerLead: Number.isFinite(revenuePerLead) ? revenuePerLead : null,
    variablePerLead: Number.isFinite(variablePerLead) ? variablePerLead : null,
    dbPerLead: Number.isFinite(dbPerLead) ? dbPerLead : null,
    dbGrad,
    maxLeadPrice,
    breakEvenLeads,
    safetyMargin,
    breakEvenKroner,
    breakEvenCloseRate,
    aboveBreakEven: profit != null && profit >= 0,
  };
}

export function scalingRows(inputs: Inputs): ScalingRow[] {
  return SCALE_FACTORS.map((factor) => {
    const budget = (factor / 6) * inputs.metaBudget;
    return {
      budget,
      isCurrent: factor === 6,
      ...calculate({ ...inputs, metaBudget: budget }),
    };
  });
}
