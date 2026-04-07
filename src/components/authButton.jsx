import React from "react";
import { Link } from "react-router";

function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      {/* Login Button */}
      <button
        className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
      >
        <Link to="/login">Нэвтрэх</Link>
      </button>

      {/* Register Button */}
      <button
        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition"
      >
        <Link to="/register">Бүртгүүлэх</Link>
        
      </button>
    </div>
  );
}

export default AuthButtons;