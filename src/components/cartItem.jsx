function CartItem() {
  return (
    <div className="flex items-center justify-between border rounded-xl p-4">
      
      {/* Left */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded"></div>

        <div>
          <h3 className="font-medium">
            Бор мах — Тэжээлийн
          </h3>
          <p className="text-sm text-gray-500">₮18,500 /кг</p>

          {/* Quantity */}
          <div className="flex items-center gap-2 mt-2">
            <button className="px-2 py-1 border rounded">-</button>
            <span>1</span>
            <button className="px-2 py-1 border rounded">+</button>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="text-right">
        <p className="font-semibold">₮18,500</p>
        <button className="text-red-500 text-sm mt-2">
          Устгах
        </button>
      </div>
    </div>
  );
}

export default CartItem;