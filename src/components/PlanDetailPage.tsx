"use client";

import { useSyncExternalStore, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClosePlan } from "@/lib/types";
import { getPlan } from "@/lib/storage";
import PlanDetail from "./PlanDetail";
import PlanForm from "./PlanForm";

function usePlan(planId: string): ClosePlan | undefined | null {
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return null;
    const found = getPlan(planId);
    return found ? JSON.stringify(found) : "NOT_FOUND";
  }, [planId]);
  const getServerSnapshot = useCallback(() => null, []);
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
  }, []);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (snapshot === null) return null;
  if (snapshot === "NOT_FOUND") return undefined;
  return JSON.parse(snapshot) as ClosePlan;
}

export default function PlanDetailPage({ planId }: { planId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("edit") === "true";
  const plan = usePlan(planId);

  if (plan === null) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Plan not found</h2>
        <p className="mt-2 text-sm text-gray-500">This close plan doesn&apos;t exist or has been deleted.</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Close Plan</h1>
        <PlanForm initialPlan={plan} />
      </div>
    );
  }

  return <PlanDetail plan={plan} />;
}
