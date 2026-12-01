import type { Middleware } from "@reduxjs/toolkit";

export const loggerMiddleware: Middleware = (store) => (next) => (action) => {
    console.log("Previous State: ", store.getState());
    console.log("Action: ", action);

    next(action);
    console.log("Current State: ", store.getState());
};