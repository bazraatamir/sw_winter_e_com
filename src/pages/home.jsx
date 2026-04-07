import React,{useEffect,useState} from "react";
import Nav from "../components/nav";
import Hero from "../components/hero";
import ProductList from "../components/ProductList";
import { getProducts,getCategories } from "../api/apiClient";
import Features from "../components/Feature";

function Home() {
    const [produsts,setProducts]= useState()
    const [category,setCategory] = useState()
    

    useEffect(()=>{
            async function test() {
                try{
                    let productData = await getProducts()
                    let categoriesData = await getCategories()
                    setProducts(productData)
                    setCategory(categoriesData)
                    
                }catch(error){
                    console.log(error)
                }
                
            }
            test()
    },[])
 
                   

    return ( 
    <div>
        <header>
            <Nav/>
            <Hero/>
            <Features/>
        </header>
        <main>
            {produsts?
                <div>
                    
                        <div className="w-full py-16" >   
                            <ProductList lists={produsts}  />
                        </div>
                   
                        
                    
                    
                   
                </div>:<p>Loading...</p>
            }
            
        </main>
     
        
    
    </div>  );
}

export default Home;