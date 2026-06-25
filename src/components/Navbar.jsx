import {FaShoppingCart} from "react-icons/fa";

import React from 'react'
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const {cart} = useSelector((state)=>state);
  return (
    <nav className="">
      <div className='flex  justify-between items-center h-20 max-w-6xl mx-auto'>
<NavLink to= "/">
<div className="ml-5">
<img  className ="h-17"src="https://dgyugonj9a9mu.cloudfront.net/CH_Logo_Asset_7e5d4ea6cb.png"/>
</div>

</NavLink>

        
<div className="flex items-center font-medium text-slate-100 mr-5 space-x-5">
<NavLink to="/" >
        <p>Home</p>

</NavLink>
<NavLink to="/cart">
    <div className="relative">
        <FaShoppingCart className="text-3xl"/>
        {
           cart.length>0 &&
           <span className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex justify-center items-center animate-bounce rounded-full text-white">{cart.length}</span>

        }
    </div>
</NavLink>
</div>

      </div>



    </nav>
  )
}

export default Navbar
