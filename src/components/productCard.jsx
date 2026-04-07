import React from "react";
import { Link } from "react-router";
import { saveCart,getCart,addToCart } from "../api/apiClient";
function ProductCard({item}) {

  const addCart = async(arg)=>{
    let user = JSON.parse(localStorage.getItem("user"))
    let userData = await getCart(user.id)
    const addData =  {
      name:arg.name,
      image:arg.image,
      price:arg.price,
      stock:1
    }
    if (userData.length<= 0){
     
      let  userCart = {
      userID:user.id,
      data:[addData],
    
      }
      let test = await saveCart(userCart)
      return
    } 
    let findItem = userData[0].data.find(el=>el.id===arg.id)
    if(!findItem){
    userData[0].data.push(addData)
    let test = await addToCart(userData[0])
    return

   }
   userData[0].data = userData[0].data.map(el=>{
      if (el.id===arg.id){
        el.stock++
      }
    return el
   })

   let test = await addToCart(userData[0])
    return
  }

    return ( item &&
    
    <div className="max-w-sm rounded-2xl shadow-md overflow-hidden bg-white">
      <Link to={`/detail/${item.id}`}>
      <img
        src={`${item.image}`}
        alt="product"
        className="w-full h-56 object-cover"
      />
      </Link>

      <div className="p-4 space-y-2">
        <Link to={`/detail/${item.id}`}>
        <h2 className="text-lg font-semibold text-gray-800">
          {item.name}
        </h2>

        <p className="text-gray-500 text-sm">
          Short product description goes here.
        </p>
        </Link>
        <div className="flex items-center justify-between pt-2">
          <Link to={`/detail/${item.id}`}>
            <span className="text-xl font-bold text-black">{item.price}</span>
          </Link>
          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800" onClick={()=>{addCart(item)}}>
            Add to Cart
          </button>
        </div>
      </div>

    </div>
    );
}

export default ProductCard;
