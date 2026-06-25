import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { remove, add } from '../redux/Slices/CartSlice';
import { toast } from "react-toastify";

const Product = ({ post }) => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const addTocart = () => {
    dispatch(add(post));
    toast.success("Item added to Cart");
  }

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item removed from Cart");
  }

  return (
    <div className='flex  flex-col items-center hover:scale-110 trasition duration-300 ease-in shadow-[0_3px_10px_rgb(0,0,0,0.2)] gap-3 p-4 mt-4 rounded-xl cursor-pointer'>
      <div><p className='text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1'>{post.title.split(" ").slice(0,3).join(" ")+"..."}</p></div>
      <div><p className='w-40 text-gray-700 font-normal text-[10px] text-left'>{post.description.split(" ").slice(0,10).join(" ")+ "..."}</p></div>
      <div className='h-[180]'><img className='h-full w-full' src={post.image} /></div>

      <div className='flex justify-between gap-13 items-center w-full mt-5'>

<div><p className='text-green-600 font-semibold'>${post.price}</p></div>

      {cart.some((p) => p.id === post.id)
        ? <button onClick={removeFromCart} className='cursor-pointer text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white trasition duration-300 ease-in'>Remove Item</button>
        : <button onClick={addTocart} className='cursor-pointer text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white trasition duration-300 ease-in'>Add to Cart</button>
      }




      </div>

      
    </div>
  )
}

export default Product