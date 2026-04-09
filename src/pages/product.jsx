import React,{useEffect,useState} from "react";
import Nav from "../components/nav";
import ProductCard from "../components/productCard";
import ProductsService from "../api/hook/product";


function Products() {
    const [products,loading,error ] =  ProductsService()
    return ( <>
  
    <main>
        <div className="w-[90%] m-auto  flex flex-row gap-6 py-18 ">
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>health</button>
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>origanic</button>
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>test</button>
            </div>
            <div className=" w-[90%] m-auto grid grid-cols-4 gap-4   ">
                {
                    products? products.map(el=><ProductCard item={el}/>)
                    :!loading && error? <p>Алдаа</p>
                    :<p>loading ...</p>
                }
            </div>
    </main>
    
    </> );
}
export default Products;