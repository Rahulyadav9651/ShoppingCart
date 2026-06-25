import { FcDeleteDatabase } from "react-icons/fc"
import React from 'react'
import { useDispatch } from "react-redux"
import { remove } from "../redux/Slices/CartSlice";
import toast from "react-hot-toast";

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item removed");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-6 hover:scale-[1.01] transition duration-200">

      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
        <img className="w-full h-full object-cover" src={item.image} alt={item.title} />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h2 className="text-sm font-semibold text-gray-800 truncate">{item.title}</h2>
        <p className="text-xs text-gray-400 mt-1 line-clamp-2">
          {item.description.split(" ").slice(0, 13).join(" ") + "..."}
        </p>
        <p className="text-green-600 font-bold mt-2">${item.price}</p>
      </div>

      {/* Remove */}
      <button
        onClick={removeFromCart}
        className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-500 text-xs font-medium px-3 py-2 rounded-lg transition duration-200"
      >
        <FcDeleteDatabase className="text-lg" />
        Remove
      </button>

    </div>
  );
};

export default CartItem;