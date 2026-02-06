import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./component/Cart";

import ProductList from "./component/ProductList"; // ✅ make sure this path matches your folder name

function App() {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<ProductList />} />  
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

