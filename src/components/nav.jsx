import React, { useState } from "react";
import { Link } from "react-router";
import AuthButtons from "./authButton";
import { getUser,removeUser } from "../api/authservice";
import { useEffect } from "react";

function Nav() {
  const [user,setUser]=useState()
    useEffect(()=>{
      let data = getUser()
      setUser(data)

    },[])
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-white shadow">
      {/* Logo */}
      <div className="text-lg font-bold text-green-700">
        NicheFoods
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search (placeholder) */}
       
        <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/product" className="hover:text-gray-300">Product</Link>

        {/* Auth Buttons */}
        {
          !user?<AuthButtons />:<button onClick={()=>{removeUser()}}>logout</button>
        }
        
      </div>
    </div>
  );
}

export default Nav;

