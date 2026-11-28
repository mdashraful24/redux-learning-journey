import type { RootState } from "@/redux/store";

export const selectFilters = (state: RootState) => state.filters;
export const selectQuery = (state: RootState) => state.filters.query;
export const selectPriorityFilter = (state: RootState) => state.filters.priority;
export const selectStatusFilter = (state: RootState) => state.filters.status;
export const selectSortModeFilter = (state: RootState) => state.filters.sort;
