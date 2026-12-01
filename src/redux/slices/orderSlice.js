import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
  name: 'orders',

  initialState: {
    orders: []
  },

  reducers: {
    placeOrder: (state, action) => {
      state.orders.push(action.payload);
    },

    clearOrders: (state) => {
      state.orders = [];
    }
  }
});

export const { placeOrder, clearOrders } = orderSlice.actions;

export default orderSlice.reducer;