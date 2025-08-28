import { configureStore } from "@reduxjs/toolkit";
import pricePlansReducer from "@/store/slices/pricePlansSlice";
import pagesReducer from "@/store/slices/pagesSlice";
import productsReducer from "@/store/slices/productsSlice";

export const store = configureStore({
  reducer: {
    pages: pagesReducer,
    products: productsReducer,
    pricePlans: pricePlansReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
