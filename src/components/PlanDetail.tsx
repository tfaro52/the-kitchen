"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClosePlan } from "@/lib/types";
import { deletePlan } from "@/lib/storage";
import StageBadge from "./StageBadge";
import StatusBadge from "./StatusBadge";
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
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PlanDetail({ plan }: { plan: ClosePlan }) {
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function handleDelete() {
    deletePlan(plan.id);
    router.push("/");
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{plan.dealName}</h1>
            <StageBadge stage={plan.stage} />
          </div>
          <p className="text-gray-500 mt-1">{plan.company}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push(`/plans/${plan.id}?edit=true`)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
            Edit
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
            Delete
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">
            Are you sure you want to delete this close plan? This action cannot be undone.
          </p>
          <div className="mt-3 flex gap-2">
            <button onClick={handleDelete} className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 transition-colors">
              Yes, Delete
            </button>
            <button onClick={() => setShowDeleteConfirm(false)} className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-white transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Deal Overview */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Deal Overview</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Deal Value</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">{formatCurrency(plan.dealValue)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Expected Close</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">{formatDate(plan.expectedCloseDate)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Created</p>
            <p className="text-sm text-gray-600 mt-1">{formatDate(plan.createdAt)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Last Updated</p>
            <p className="text-sm text-gray-600 mt-1">{formatDate(plan.updatedAt)}</p>
          </div>
        </div>
        {plan.actionItems.length > 0 && (
          <div className="mt-6">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Action Item Progress</p>
            <ProgressBar items={plan.actionItems} />
          </div>
        )}
      </section>

      {/* Stakeholders */}
      {plan.stakeholders.length > 0 && plan.stakeholders.some((s) => s.name) && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Stakeholders</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {plan.stakeholders.filter((s) => s.name).map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{s.title || "—"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{s.role || "—"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {s.email ? <a href={`mailto:${s.email}`} className="text-indigo-600 hover:text-indigo-800">{s.email}</a> : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Action Items */}
      {plan.actionItems.length > 0 && plan.actionItems.some((a) => a.task) && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Action Items</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {plan.actionItems.filter((a) => a.task).map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 text-sm text-gray-900">{item.task}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.owner || "—"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.dueDate ? formatDate(item.dueDate) : "—"}</td>
                    <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Decision Criteria */}
      {plan.decisionCriteria.length > 0 && plan.decisionCriteria.some((c) => c) && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Decision Criteria</h2>
          <ul className="space-y-2">
            {plan.decisionCriteria.filter((c) => c).map((c, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-700">{c}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Next Steps */}
      {plan.nextSteps && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Next Steps</h2>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{plan.nextSteps}</p>
        </section>
      )}

      {/* Notes */}
      {plan.notes && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Notes</h2>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{plan.notes}</p>
        </section>
      )}
    </div>
  );
}
