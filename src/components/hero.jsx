import React from "react";
import img from "../assets/hero.jpg"
function Hero() {
  return (
    <div className="bg-green-50 p-8 rounded-xl flex justify-between items-center">
      <div className="max-w-xl">
        <p className="text-sm text-green-600 mb-2">🌱 Шинэ ургац ирлээ</p>
        <h1 className="text-3xl font-bold mb-4">
          Монголын шилдэг фермерүүдийн бүтээгдэхүүн
        </h1>
        <p className="text-gray-600 mb-6">
          Шууд фермерээс таны гарт — дундын зуучлагчгүй, шинэхэн, байгалийн, итгэлтэй хүнс.
        </p>

        <div className="flex gap-3">
          <button className="px-5 py-2 bg-green-600 text-white rounded-lg">
            Одоо захиалах
          </button>
          <button className="px-5 py-2 border rounded-lg">
            Фермерүүд үзэх →
          </button>
        </div>
      </div>

      <div className="w-40 h-40 bg-green-200 rounded-full flex items-center justify-center">
        🥗
      </div>
    </div>
  );
}



export default Hero;