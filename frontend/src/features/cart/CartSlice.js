import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  couponCode: null,
  discount: 0,
  checkOutStatus: "CART", // CART | ADDRESS | PAYMENT | REVIEW
  error: null,
  isLoading: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }

      state.totalItems += 1;
      state.totalPrice += product.price;
    },
    removeFromCart: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;

      state.totalItems -= item.quantity;
      state.totalPrice -= item.price * item.quantity;
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item || quantity < 1) return;

      const diff = quantity - item.quantity;
      state.totalItems += diff;
      state.totalPrice += item.price * diff;

      item.quantity = quantity;
    },
    applyCoupon : (state,action) => {
        const code = action.payload;

        if(code === "NEW10") {
            state.couponCode = code;
            state.discount = 10;
            state.totalPrice = state.totalPrice - state.totalPrice * 0.1;

        }

    },

    removeCoupon:(state) => {
        state.couponCode = null;
        state.discount = 0;
    },
    nextStep:(state,action) => {
      const steps = ["CART","ADDRESS","PAYMENT","REVIEW","SUCCESS"]
      const currentIndex   = steps.indexOf(state.checkOutStatus);

      if(currentIndex < steps.length -1) {
        state.checkOutStatus = steps[currentIndex+1];

      }

    },
    prevStep: (state) => {
     const steps = ["CART","ADDRESS","PAYMENT","REVIEW","SUCCESS"];
     const currentIndex = steps.indexOf(state.checkOutStatus)

     if(currentIndex > 0){
      state.checkOutStatus = steps[currentIndex -1]
     }
    },
clearCart: () => {
  localStorage.removeItem("cart");
  return initialState;
}

  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart,applyCoupon,removeCoupon ,nextStep,prevStep} =
  cartSlice.actions;

export default cartSlice.reducer;

