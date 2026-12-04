import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { ITask, ITaskInput } from './features/tasks';

export const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL
    }),
    tagTypes: ["Tasks"],
    // Global level use case (not appropriate)
    // refetchOnfocus: true,
    endpoints: (build) => ({
        getTasks: build.query<ITask[], undefined>({
            query: () => ({ url: '/tasks' }),
            providesTags: ["Tasks"],
        }),
        getTaskById: build.query<ITask, string | null>({
            // query: (id) => `/tasks/${id}`,
            query: (id) => ({ url: `/tasks/${id}` }),
        }),
        createTask: build.mutation<ITask, ITaskInput>({
            query: (body) => ({
                url: '/tasks', method: 'POST', body
            }),
            invalidatesTags: ["Tasks"],
        }),
        updateTask: build.mutation<ITask, { id: string; change: Partial<ITaskInput> }>({
            query: ({ id, change }) => ({
                url: `/tasks/${id}`, method: 'PATCH', change
            }),
            invalidatesTags: ["Tasks"],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useCreateTaskMutation,
    useGetTaskByIdQuery,
    useUpdateTaskMutation,
} = baseApi;
