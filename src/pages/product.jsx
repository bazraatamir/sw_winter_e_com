import React,{useEffect,useState} from "react";
import Nav from "../components/nav";
import ProductCard from "../components/productCard";
import { getProducts } from "../api/apiClient";


function Products() {
    const [produsts,setProducts]= useState()

    useEffect(()=>{
            async function test() {
                try{
                    let productData = await getProducts()
                    setProducts(productData)
                }catch(error){
                    console.log(error)
                }
                
            }
            test()
    },[])

    const dataFilter = (arg)=>{
        console.log(arg)
        let data =produsts.filter(el=>el.category===arg)
        setProducts(data)
        
    }
    
    return ( <>
    <header>    
            <Nav/>
            
    </header>
    <main>
        <div className="w-[90%] m-auto  flex flex-row gap-6 py-18 ">
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>health</button>
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>origanic</button>
                <button className="border-1 border-[#507B00] px-3 py-1 rounded-[50px]" onClick={(e)=>{dataFilter(e.target.innerText)}}>test</button>
            </div>
            <div className=" w-[90%] m-auto grid grid-cols-4 gap-4   ">
                {
                    produsts && produsts.map(el=><ProductCard item={el}/>)
                }

            </div>
    </main>
    
    </> );
}

export default Products;