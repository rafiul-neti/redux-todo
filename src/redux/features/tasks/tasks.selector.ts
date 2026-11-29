import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";
import { selectFilters } from "../filters";

export const selectAllTasks = (state: RootState) => state.tasks;
export const selectTotalCount = (state: RootState) => state.tasks.length;

export const selectTaskById = (state: RootState, id: string) =>
  state.tasks.find((item) => item.id === id);

export const selectTaskStatus = createSelector([selectAllTasks], (tasks) => {
  const stats = {
    total: 0,
    byStatus: { pending: 0, "in-progress": 0, done: 0 },
    byPriority: { low: 0, medium: 0, high: 0 },
  };

  for (const task of tasks) {
    stats.byPriority[task.priority] += 1;
    stats.byStatus[task.status] += 1;
  }

  stats.total = tasks.length;

  return stats;
});

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectFilters],
  (tasks, filters) => {
    const { priority, query, sort, status } = filters;

    const normalizedSearchQuery = query.trim().toLowerCase();

    const filteredTasks = tasks.filter((task) => {
      if (priority !== "all" && task.priority !== priority) {
        return false;
      }

      if (status !== "all" && task.status !== status) {
        return false;
      }

      if (normalizedSearchQuery) {
        const text = `${task.title} ${task.description}`.toLowerCase();

        if (!text.includes(normalizedSearchQuery)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...filteredTasks];

    switch (sort) {
      case "newest":
        sorted.sort((a, b) => b.createdAt - a.createdAt);
        break;

      case "oldest":
        sorted.sort((a, b) => a.createdAt - b.createdAt);
        break;
    }

    return sorted;
  },
);
