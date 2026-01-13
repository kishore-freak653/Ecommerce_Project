import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlicer";

import themeReducer from "../features/theme/themeSlice";

import userReducer from "../features/user/userSlice";
import usersReducer from "../features/user/userSlice";
import cartReducer from "../features/cart/CartSlice";   
import { localstorage, saveCart } from "./loadCart";

const preloadState = localstorage
//creates the redux store
//and adds the counter reducer to it
export const store = configureStore({
    reducer:{
        counter:counterReducer,
        theme:themeReducer,
        user:userReducer,
        users:usersReducer,
        cart:cartReducer
    },
    preloadState
})

store.subscribe(() => {
  saveCart(store.getState().cart);
});