import { configureStore, createReducer } from "@reduxjs/toolkit";
import productReducer from "../features/ShopCart/ProductSlice"
import cartReducer from "../features/ShopCart/cartSlice"


export const store=configureStore({
    reducer:{
        products:productReducer,
        cart:cartReducer
       
    }
})