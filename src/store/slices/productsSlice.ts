import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = { items: PRODUCTS };

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    updateProduct: (state, action: PayloadAction<Product>) => {
      state.items = state.items.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
    },
  },
});

export const { updateProduct } = productsSlice.actions;
export default productsSlice.reducer;
