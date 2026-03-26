import { ClosePlan } from "./types";

const STORAGE_KEY = "the-kitchen-close-plans";

export function getPlans(): ClosePlan[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as ClosePlan[];
  } catch {
    return [];
  }
}

export function getPlan(id: string): ClosePlan | undefined {
  return getPlans().find((p) => p.id === id);
}

export function savePlan(plan: ClosePlan): void {
  const plans = getPlans();
  const index = plans.findIndex((p) => p.id === plan.id);
  if (index >= 0) {
    plans[index] = { ...plan, updatedAt: new Date().toISOString() };
  } else {
    plans.push(plan);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

export function deletePlan(id: string): void {
  const plans = getPlans().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
