"use client";

import Link from "next/link";
import { ClosePlan } from "@/lib/types";
import StageBadge from "./StageBadge";
import ProgressBar from "./ProgressBar";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PlanCard({ plan }: { plan: ClosePlan }) {
  return (
    <Link
      href={`/plans/${plan.id}`}
      className="block rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {plan.dealName}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">{plan.company}</p>
        </div>
        <StageBadge stage={plan.stage} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Value</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">
            {formatCurrency(plan.dealValue)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Close Date</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">
            {formatDate(plan.expectedCloseDate)}
          </p>
        </div>
      </div>

      {plan.actionItems.length > 0 && (
        <div className="mt-4">
          <ProgressBar items={plan.actionItems} />
        </div>
      )}

      <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
        <span>{plan.stakeholders.length} stakeholder{plan.stakeholders.length !== 1 ? "s" : ""}</span>
        <span>{plan.actionItems.length} action item{plan.actionItems.length !== 1 ? "s" : ""}</span>
      </div>
    </Link>
  );
}
