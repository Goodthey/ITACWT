import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PAGES } from "@/data/pages";
import { Page } from "@/types";

interface PagesState {
  items: Page[];
}

const initialState: PagesState = { items: PAGES };

export const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    updatePage: (state, action: PayloadAction<Page>) => {
      state.items = state.items.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
    },
  },
});

export const { updatePage } = pagesSlice.actions;

export default pagesSlice.reducer;
