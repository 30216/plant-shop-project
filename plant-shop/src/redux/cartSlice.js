import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {}
  },

  reducers: {

    addToCart: (state, action) => {
      const plant = action.payload;

      if (state.items[plant.id]) {
        state.items[plant.id].quantity += 1;
      } else {
        state.items[plant.id] = { ...plant, quantity: 1 };
      }
    },

    increaseQuantity: (state, action) => {
      state.items[action.payload].quantity += 1;
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;

      if (state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
      } else {
        delete state.items[id];
      }
    },

    removeItem: (state, action) => {
      delete state.items[action.payload];
    }
  }
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem
} = cartSlice.actions;

export default cartSlice.reducer;