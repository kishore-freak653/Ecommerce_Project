import { useState } from "react";

import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementVyAmount,
  reset,
} from "./features/counter/counterSlicer";
import { toggleTheme } from "./features/theme/themeSlice";
import { fetchUsers,} from "./features/user/userSlice";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import CheckOut from "./pages/CheckOut";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";


function App() {
  const count = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.user.name);

  const {users,loading,error}= useSelector((state)=> state.users);



  const dispatch = useDispatch();

  return (
    <>
      <BrowserRouter>
        {/* <NavBar /> */}
        <div style={{ width:'100%',overflowX:"hidden" }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckOut />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
