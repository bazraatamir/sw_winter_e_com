import React, { useState } from "react";
import { register } from "../api/apiClient";

function Register() {
    const [email,setEmail]=useState()
    const [ password,setPassword]= useState()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">

        <h2 className="text-2xl font-bold text-center mb-6">
          Бүртгүүлэх
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Нэр</label>
          <input
            type="text"
            placeholder="Таны нэр"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Имэйл</label>
          <input
            type="email"
            onChange={(e)=>{setEmail(e.target.value)}}
            placeholder="example@mail.com"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Нууц үг</label>
          <input
            type="password"
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Нууц үг давтах</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <input type="checkbox" />
          <span>
            Би үйлчилгээний нөхцөл зөвшөөрч байна
          </span>
        </div>

        {/* Button */}
        <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700" onClick={()=>{register(email,password)}}>
          Бүртгүүлэх
        </button>

        {/* Divider */}
        <div className="my-4 text-center text-gray-400">эсвэл</div>

        {/* Social */}
        <button className="w-full py-2 border rounded-lg mb-3">
          Google-ээр бүртгүүлэх
        </button>

        {/* Login link */}
        <p className="text-center text-sm mt-4">
          Бүртгэлтэй юу?{" "}
          <span className="text-green-600 cursor-pointer">
            Нэвтрэх
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;