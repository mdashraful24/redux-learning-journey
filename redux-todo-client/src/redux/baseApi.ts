import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL
    }),
    endpoints: (build) => ({
        getTasks: build.query({
            query: () => ({
                url: '/tasks',
                method: 'GET'
            }),
        }),
    }),
});

export const {
    useGetTasksQuery
} = baseApi;
