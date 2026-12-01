import { combineReducers } from "@reduxjs/toolkit";
import { filtersReducer } from "@/redux/features/filters";

export const rootReducer = combineReducers({
  filters: filtersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
