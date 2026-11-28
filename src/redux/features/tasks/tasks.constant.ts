import type { TTaskPriority, TTaskStatus } from "./tasks.type";

export const TASK_STATUS: TTaskStatus[] = ["pending", "in-progress", "done"];

export const STATUS_LABEL: Record<TTaskStatus, string> = {
  pending: "Pending",
  "in-progress": "In Progress",
  done: "Done",
};

// task priority
export const TASK_PRIORITY: TTaskPriority[] = ["high", "medium", "low"];

export const PRIORITY_LABEL: Record<TTaskPriority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};
