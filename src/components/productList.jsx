import React,{useEffect, useState} from "react";
import ProductCard from "./productCard";

function ProductList({lists}) {
    let currentDate = new Date( Date.now())
    let currentDay = currentDate.getFullYear()  +"-"+ (currentDate.getMonth()+1) +"-"+ currentDate.getDay()

    
    
    return ( 
    <div className=" w-[90%] m-auto flex flex-col  ">   
        <div className=" py-6">
            <h1> Хямдралтай бүтээгдэхүүн</h1>
        </div>
        
        <div className="flex flex-row gap-12">
            {
                lists && lists.map(el=> <ProductCard item={el} />) 
            }
        </div>

    
    </div> );
}

export default ProductList;