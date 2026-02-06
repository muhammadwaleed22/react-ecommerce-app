// 
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./productList.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchproduct } from "../features/shopCart/ProductSlice";
import { addToCart } from "../features/ShopCart/cartSlice";

function ProductList() {
  const { items: product, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();


  const [maxPrice, setMaxPrice] = useState(1000);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchproduct());
    }
  }, [status, dispatch]);

  if (status === "loading") return <h1>Loading product...</h1>;
  if (status === "failed") return <h3>Failed to load products. Please try again.</h3>;


  const filteredProducts = product.filter((item) => item.price <= maxPrice);

  
  const maxProductPrice = Math.max(...product.map((item) => item.price), 0);

  return (
    <>
      <Navbar />

    
      <div className="filter-container">
        <h3>Filter by Price</h3>
        <div className="slider-container">
          <input
            type="range"
            min="0"
            max={Math.ceil(maxProductPrice)}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="slider"
          />
          <p>Showing products under: <strong>${maxPrice}</strong></p>
        </div>
      </div>

    
      <div className="product-list">
        {filteredProducts.length === 0 ? (
          <h2>No products found under ${maxPrice}</h2>
        ) : (
          filteredProducts.map((item) => (
            <div className="product-cart" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h2>
                {item.title.length > 20
                  ? `${item.title.slice(0, 20)}...`
                  : item.title}
              </h2>
              <p>Price: ${item.price}</p>
              <button onClick={() => dispatch(addToCart(item))}>
                Add to cart
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ProductList;
