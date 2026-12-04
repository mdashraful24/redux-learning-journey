import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL
    }),
    // Global level use case (not appropriate)
    // refetchOnfocus: true,
    endpoints: (build) => ({
        getTasks: build.query({
            query: () => ({ url: '/tasks' }),
        }),
        getTaskById: build.query({
            // query: (id) => `/tasks/${id}`,
            query: (id) => ({ url: `/tasks/${id}` }),
        }),
        createTask: build.mutation({
            query: (body) => ({
                url: '/tasks', method: 'POST', body
            }),
        }),
    }),
});

export const {
    useGetTasksQuery,
    useCreateTaskMutation,
    useGetTaskByIdQuery,
} = baseApi;
