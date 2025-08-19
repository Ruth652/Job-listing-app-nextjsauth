
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bookmarkApi = createApi({
  reducerPath: "bookmarkApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://akil-backend.onrender.com",
  }),
  tagTypes: ["Bookmarks"],
  endpoints: (builder) => ({
    
    getBookmarks: builder.query<any[], string | undefined>({
      query: (token) => ({
        url: "/bookmarks",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }),
      providesTags: ["Bookmarks"],
    }),

    toggleBookmark: builder.mutation<void, { id: string; token?: string }>({
      query: ({ id, token }) => ({
        url: `/bookmarks/${id}`,
        method: "POST",
        body: {},
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }),
      invalidatesTags: ["Bookmarks"],
    }),

    removeBookmark: builder.mutation<void, { id: string; token?: string }>({
      query: ({ id, token }) => ({
        url: `/bookmarks/${id}`,
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }),
      invalidatesTags: ["Bookmarks"],
    }),
  }),
});

export const {
  useGetBookmarksQuery,
  useToggleBookmarkMutation,
  useRemoveBookmarkMutation,
} = bookmarkApi;
