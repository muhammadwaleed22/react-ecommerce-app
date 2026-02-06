
import React from "react";
import Navbar from "./Navbar";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart, updateQuantity } from "../features/ShopCart/cartSlice";

function Cart() {
  const { item: cartitem, totalprice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  return (
    <>
      <Navbar />
      <div className="cart-page-container">
        <div className="cart-container">
          <h2>Your Cart</h2>

          {cartitem.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cartitem.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-details">
                  <h3>{item.title}</h3>

                  {/* ✅ Show total price for this product */}
                  <p>Price: ${item.price * item.quantity}</p>

                  <div className="quantity-controls">
                    {/* ➖ Decrease button */}
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>

                    {/* Quantity display */}
                    <span className="quantity-value">{item.quantity}</span>

                    {/* ➕ Increase button */}
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>

                    {/* Remove button */}
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          <div className="cart-total">
            <p>Total: ${totalprice}</p>
          </div>

          <button className="back-button" onClick={() => navigate("/")}>
            Back To Shopping
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;
