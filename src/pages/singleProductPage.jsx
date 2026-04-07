import React,{useEffect,useState} from "react";
import { useParams } from "react-router";
import { getProduct } from "../api/apiClient";

function SingleProductPage() {
    const [product,setProduct]= useState()
    let params = useParams()
       
    useEffect(()=>{
        
        const getData = async()=>{
           const data = await getProduct(params.id)
            setProduct(data)
        }
        getData()
    },[])

    return ( <>
    <div>
        {
        product &&
        <h1>{product.name}</h1>
        }
        
    </div>
    
    </> );
}

export default SingleProductPage;