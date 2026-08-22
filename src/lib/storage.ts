import { DEMO_INPUTS, EMPTY_INPUTS, type Inputs } from "./economics";

const STORAGE_KEY = "all-in-web-kpi-inputs";

function parseInputs(value: unknown): Inputs | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const metaBudget = record.metaBudget;
  const leadPrice = record.leadPrice;
  const closeRate = record.closeRate;
  const aov = record.aov;
  const costPerCustomer = record.costPerCustomer;

  if (
    typeof metaBudget !== "number" ||
    typeof leadPrice !== "number" ||
    typeof closeRate !== "number" ||
    typeof aov !== "number" ||
    typeof costPerCustomer !== "number"
  ) {
    return null;
  }

  let otherCosts = 0;
  if (typeof record.otherCosts === "number") {
    otherCosts = record.otherCosts;
  } else if (typeof record.feePerLead === "number" && leadPrice > 0) {
    otherCosts = (metaBudget / leadPrice) * record.feePerLead;
  }

  return {
    metaBudget,
    leadPrice,
    closeRate,
    aov,
    otherCosts,
    costPerCustomer,
  };
}

export function loadInputs(): Inputs {
  if (typeof localStorage === "undefined") {
    return DEMO_INPUTS;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEMO_INPUTS;
    }

    return parseInputs(JSON.parse(raw)) ?? DEMO_INPUTS;
  } catch {
    return DEMO_INPUTS;
  }
}

export function saveInputs(inputs: Inputs) {
  if (typeof localStorage === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
}

export function emptyInputs(): Inputs {
  return { ...EMPTY_INPUTS };
}
