export interface Stakeholder {
  id: string;
  name: string;
  title: string;
  role: string;
  email: string;
}

export interface ActionItem {
  id: string;
  task: string;
  owner: string;
  dueDate: string;
  status: "not_started" | "in_progress" | "completed" | "blocked";
}

export interface ClosePlan {
  id: string;
  dealName: string;
  company: string;
  dealValue: number;
  expectedCloseDate: string;
  stage: "discovery" | "qualification" | "proposal" | "negotiation" | "closed_won" | "closed_lost";
  stakeholders: Stakeholder[];
  actionItems: ActionItem[];
  decisionCriteria: string[];
  nextSteps: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export const STAGE_LABELS: Record<ClosePlan["stage"], string> = {
  discovery: "Discovery",
  qualification: "Qualification",
  proposal: "Proposal",
  negotiation: "Negotiation",
  closed_won: "Closed Won",
  closed_lost: "Closed Lost",
};

export const STATUS_LABELS: Record<ActionItem["status"], string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  completed: "Completed",
  blocked: "Blocked",
};
