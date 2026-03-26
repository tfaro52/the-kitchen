"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClosePlan, Stakeholder, ActionItem, STAGE_LABELS, STATUS_LABELS } from "@/lib/types";
import { savePlan, generateId } from "@/lib/storage";
import StatusBadge from "./StatusBadge";

interface PlanFormProps {
  initialPlan?: ClosePlan;
}

function emptyStakeholder(): Stakeholder {
  return { id: generateId(), name: "", title: "", role: "", email: "" };
}

function emptyActionItem(): ActionItem {
  return { id: generateId(), task: "", owner: "", dueDate: "", status: "not_started" };
}

function emptyPlan(): ClosePlan {
  return {
    id: generateId(),
    dealName: "",
    company: "",
    dealValue: 0,
    expectedCloseDate: "",
    stage: "discovery",
    stakeholders: [emptyStakeholder()],
    actionItems: [emptyActionItem()],
    decisionCriteria: [""],
    nextSteps: "",
    notes: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function PlanForm({ initialPlan }: PlanFormProps) {
  const router = useRouter();
  const [plan, setPlan] = useState<ClosePlan>(initialPlan ?? emptyPlan());

  function updateField<K extends keyof ClosePlan>(key: K, value: ClosePlan[K]) {
    setPlan((prev) => ({ ...prev, [key]: value }));
  }

  function updateStakeholder(index: number, field: keyof Stakeholder, value: string) {
    const updated = [...plan.stakeholders];
    updated[index] = { ...updated[index], [field]: value };
    updateField("stakeholders", updated);
  }

  function addStakeholder() {
    updateField("stakeholders", [...plan.stakeholders, emptyStakeholder()]);
  }

  function removeStakeholder(index: number) {
    updateField("stakeholders", plan.stakeholders.filter((_, i) => i !== index));
  }

  function updateActionItem(index: number, field: keyof ActionItem, value: string) {
    const updated = [...plan.actionItems];
    updated[index] = { ...updated[index], [field]: value };
    updateField("actionItems", updated);
  }

  function addActionItem() {
    updateField("actionItems", [...plan.actionItems, emptyActionItem()]);
  }

  function removeActionItem(index: number) {
    updateField("actionItems", plan.actionItems.filter((_, i) => i !== index));
  }

  function updateCriteria(index: number, value: string) {
    const updated = [...plan.decisionCriteria];
    updated[index] = value;
    updateField("decisionCriteria", updated);
  }

  function addCriteria() {
    updateField("decisionCriteria", [...plan.decisionCriteria, ""]);
  }

  function removeCriteria(index: number) {
    updateField("decisionCriteria", plan.decisionCriteria.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    savePlan(plan);
    router.push(`/plans/${plan.id}`);
  }

  const inputClass =
    "block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Deal Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Deal Information</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Deal Name *</label>
            <input
              type="text"
              required
              className={inputClass}
              value={plan.dealName}
              onChange={(e) => updateField("dealName", e.target.value)}
              placeholder="e.g. Enterprise Platform License"
            />
          </div>
          <div>
            <label className={labelClass}>Company *</label>
            <input
              type="text"
              required
              className={inputClass}
              value={plan.company}
              onChange={(e) => updateField("company", e.target.value)}
              placeholder="e.g. Acme Corp"
            />
          </div>
          <div>
            <label className={labelClass}>Deal Value ($)</label>
            <input
              type="number"
              min={0}
              className={inputClass}
              value={plan.dealValue || ""}
              onChange={(e) => updateField("dealValue", Number(e.target.value) || 0)}
              placeholder="50000"
            />
          </div>
          <div>
            <label className={labelClass}>Expected Close Date</label>
            <input
              type="date"
              className={inputClass}
              value={plan.expectedCloseDate}
              onChange={(e) => updateField("expectedCloseDate", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Stage</label>
            <select
              className={inputClass}
              value={plan.stage}
              onChange={(e) => updateField("stage", e.target.value as ClosePlan["stage"])}
            >
              {Object.entries(STAGE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Key Stakeholders</h2>
          <button
            type="button"
            onClick={addStakeholder}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add
          </button>
        </div>
        <div className="space-y-4">
          {plan.stakeholders.map((s, i) => (
            <div key={s.id} className="grid grid-cols-1 gap-3 sm:grid-cols-4 items-end rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div>
                <label className={labelClass}>Name</label>
                <input className={inputClass} value={s.name} onChange={(e) => updateStakeholder(i, "name", e.target.value)} placeholder="Jane Doe" />
              </div>
              <div>
                <label className={labelClass}>Title</label>
                <input className={inputClass} value={s.title} onChange={(e) => updateStakeholder(i, "title", e.target.value)} placeholder="VP of Engineering" />
              </div>
              <div>
                <label className={labelClass}>Role</label>
                <input className={inputClass} value={s.role} onChange={(e) => updateStakeholder(i, "role", e.target.value)} placeholder="Decision Maker" />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={labelClass}>Email</label>
                  <input type="email" className={inputClass} value={s.email} onChange={(e) => updateStakeholder(i, "email", e.target.value)} placeholder="jane@acme.com" />
                </div>
                {plan.stakeholders.length > 1 && (
                  <button type="button" onClick={() => removeStakeholder(i)} className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Action Items */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Action Items</h2>
          <button
            type="button"
            onClick={addActionItem}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add
          </button>
        </div>
        <div className="space-y-4">
          {plan.actionItems.map((item, i) => (
            <div key={item.id} className="grid grid-cols-1 gap-3 sm:grid-cols-5 items-end rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>Task</label>
                <input className={inputClass} value={item.task} onChange={(e) => updateActionItem(i, "task", e.target.value)} placeholder="Send proposal document" />
              </div>
              <div>
                <label className={labelClass}>Owner</label>
                <input className={inputClass} value={item.owner} onChange={(e) => updateActionItem(i, "owner", e.target.value)} placeholder="John Smith" />
              </div>
              <div>
                <label className={labelClass}>Due Date</label>
                <input type="date" className={inputClass} value={item.dueDate} onChange={(e) => updateActionItem(i, "dueDate", e.target.value)} />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={labelClass}>Status</label>
                  <div className="flex items-center gap-2">
                    <select
                      className={inputClass}
                      value={item.status}
                      onChange={(e) => updateActionItem(i, "status", e.target.value)}
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                    <StatusBadge status={item.status} />
                  </div>
                </div>
                {plan.actionItems.length > 1 && (
                  <button type="button" onClick={() => removeActionItem(i)} className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Decision Criteria */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Decision Criteria</h2>
          <button
            type="button"
            onClick={addCriteria}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add
          </button>
        </div>
        <div className="space-y-3">
          {plan.decisionCriteria.map((c, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                className={inputClass}
                value={c}
                onChange={(e) => updateCriteria(i, e.target.value)}
                placeholder="e.g. Must integrate with existing CRM"
              />
              {plan.decisionCriteria.length > 1 && (
                <button type="button" onClick={() => removeCriteria(i)} className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps & Notes */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Next Steps & Notes</h2>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Next Steps</label>
            <textarea
              rows={3}
              className={inputClass}
              value={plan.nextSteps}
              onChange={(e) => updateField("nextSteps", e.target.value)}
              placeholder="Describe the immediate next steps for this deal..."
            />
          </div>
          <div>
            <label className={labelClass}>Notes</label>
            <textarea
              rows={4}
              className={inputClass}
              value={plan.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Any additional notes or context..."
            />
          </div>
        </div>
      </section>

      {/* Submit */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
        >
          {initialPlan ? "Save Changes" : "Create Plan"}
        </button>
      </div>
    </form>
  );
}
