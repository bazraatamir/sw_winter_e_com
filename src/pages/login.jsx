import React, { useState } from "react";
import { login } from "../api/apiClient";
import { useNavigate } from "react-router";
import { setUser } from "../api/authservice";

function Login() {
  const [email,setEmail]=useState()
  const [password,setPassword]= useState()
  const [status,setStatus] = useState()
  let navigate = useNavigate();
  const handleLogin= async()=>{
      const user = await login(email,password)
      if(user.status == 200){
        setStatus(user.massege)
        setUser(user)
        navigate("/");

      }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Нэвтрэх
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Имэйл</label>
          <input
            type="email"
            placeholder="example@mail.com"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e)=>{setEmail(e.target.value)}}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Нууц үг</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e)=>{setPassword(e.target.value)}}
          />
        </div>

        {/* Remember + Forgot */}
        <div className="flex justify-between items-center text-sm mb-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Сануулах
          </label>
          <button className="text-green-600 hover:underline" >
            Нууц үг мартсан?
          </button>
        </div>

        {/* Button */}
        <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700" 
                onClick={()=>{handleLogin()}}
        
        >
          Нэвтрэх
        </button>

        {/* Divider */}
        <div className="my-4 text-center text-gray-400">эсвэл</div>

        {/* Social */}
        <button className="w-full py-2 border rounded-lg mb-3">
          Google-ээр нэвтрэх
        </button>

        {/* Register link */}
        <p className="text-center text-sm mt-4">
          Бүртгэлгүй юу?{" "}
          <span className="text-green-600 cursor-pointer">
            Бүртгүүлэх
          </span>
        </p>
        <p>{status&& status}</p>

      </div>
    </div>
  );
}

export default Login;