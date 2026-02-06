import React from 'react'
import { Link } from 'react-router-dom'
import "./Nave.css"
import { useSelector } from 'react-redux'

function Navbar() {
 const cartitem= useSelector(state=>state.cart.item)
  return (
   <nav>
    <h1>MWJ Shop</h1>
    <div>
        <Link to="/">Home</Link>
         <Link to="/Cart">Cart:({cartitem.length})</Link>
    </div>
   </nav>
  )
}

export default Navbar
