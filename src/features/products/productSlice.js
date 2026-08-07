import { createSlice } from "@reduxjs/toolkit";

const ProductsSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    products: [],
    error: null,
  },
  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess: (state, action) => {
      state.loading = false;
      state.products = action.payload;
    },
    fetchProductsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
} = ProductsSlice.actions;

export default ProductsSlice.reducer;
