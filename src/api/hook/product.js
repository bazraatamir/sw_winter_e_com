import { useState,useEffect } from "react";
import { getProducts,getCategories } from "../apiClient";

const ProductsService = ()=>{
    const [produsts,setProducts]= useState()
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState()
    useEffect(()=>{
            async function test() {
                try{

                    let productData = await getProducts()
                    setProducts(productData)   
                    setLoading(false)
                }catch(error){
                    setError(error)
                }
                
            }
            test()
    },[])
    return[produsts,loading,error]
}
export default ProductsService