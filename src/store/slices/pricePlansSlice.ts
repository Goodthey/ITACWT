import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PRICE_PLANS } from "@/data/price-plans";
import { PricePlan } from "@/types";

interface PricePlanState {
  items: PricePlan[];
}

const initialState: PricePlanState = {
  items: PRICE_PLANS,
};

export const pricePlansSlice = createSlice({
  name: "pricePlans",
  initialState,
  reducers: {
    updatePricePlans: (state, action: PayloadAction<PricePlan>) => {
      state.items = state.items.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
    },
  },
});

export const { updatePricePlans } = pricePlansSlice.actions;
export default pricePlansSlice.reducer;
