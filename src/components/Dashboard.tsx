"use client";

import { useSyncExternalStore, useCallback } from "react";
import Link from "next/link";
import { ClosePlan } from "@/lib/types";
import { getPlans } from "@/lib/storage";
import PlanCard from "./PlanCard";

function usePlans(): ClosePlan[] | null {
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return null;
    return JSON.stringify(getPlans());
  }, []);
  const getServerSnapshot = useCallback(() => null, []);
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
  }, []);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return snapshot ? (JSON.parse(snapshot) as ClosePlan[]) : null;
}

export default function Dashboard() {
  const plans = usePlans();

  if (plans === null) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        <h2 className="mt-4 text-xl font-semibold text-gray-900">No close plans yet</h2>
        <p className="mt-2 text-sm text-gray-500 max-w-sm">
          Get started by creating your first sales close plan to track your deals and action items.
        </p>
        <Link
          href="/plans/new"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create Your First Plan
        </Link>
      </div>
    );
  }

  const totalValue = plans.reduce((sum, p) => sum + p.dealValue, 0);
  const activeDeals = plans.filter((p) => !["closed_won", "closed_lost"].includes(p.stage)).length;

  return (
    <div>
      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wide">Total Plans</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{plans.length}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wide">Active Deals</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{activeDeals}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wide">Total Pipeline Value</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalValue)}
          </p>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}
