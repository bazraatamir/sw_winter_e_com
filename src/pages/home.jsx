import React,{useEffect,useState} from "react";
import Nav from "../components/nav";
import Hero from "../components/hero";
import ProductList from "../components/ProductList";
import Features from "../components/Feature";
import ProductsService from "../api/hook/product";

function Home() {
    const [products,loading,error] = ProductsService()
    return ( 
    <div>
        <header>
            <Hero/>
            <Features/>
        </header>
        <main>
            {
                products?
                <div>
                    <div className="w-full py-16" >   
                        <ProductList lists={products}  />
                    </div>
                </div>
                :!loading && error?
                <p> Алдаа гарлаа</p>
                :<p> Loading...</p>
            }
        </main>

    </div>  );
}

export default Home;