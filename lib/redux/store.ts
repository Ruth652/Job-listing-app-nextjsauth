import { configureStore } from "@reduxjs/toolkit";
import { bookmarkApi } from "./Api//bookmarkApi";
import { jobsApi } from "./Api/jobsApi";


export const store = configureStore({
  reducer: {
    [bookmarkApi.reducerPath]: bookmarkApi.reducer,
    [jobsApi.reducerPath]:jobsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(bookmarkApi.middleware, jobsApi.middleware),
});


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
