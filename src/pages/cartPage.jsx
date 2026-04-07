import { use, useEffect, useState } from "react";
import CartItem from "../components/cartItem";
import CartSummary from "../components/cartSummary";
import { getCart } from "../api/apiClient";

function CartPage() {
  const [data,setData]= useState()
  useEffect(()=>{
        let user = JSON.parse(localStorage.getItem("user"))

        const getCartData = async()=>{
           let data =await getCart(user.id)
           setData(data)

        }
        getCartData()
  },[])
  console.log(data)
  return (
    <div className="max-w-6xl mx-auto p-6">
      
      <h1 className="text-2xl font-bold mb-6">
        🛒 Миний сагс
      </h1>

      <div className="grid grid-cols-3 gap-6">
        
        {/* Left - Items */}
        {/* <div className="col-span-2 space-y-4">
          <CartItem />
          <CartItem />
          <CartItem />
        </div> */}

        {/* Right - Summary */}
        {/* <CartSummary /> */}

      </div>
    </div>
  );
}

export default CartPage;