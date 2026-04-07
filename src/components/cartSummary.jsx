function CartSummary() {
  return (
    <div className="border rounded-xl p-6 bg-gray-50">
      <h3 className="text-lg font-semibold mb-4">
        Захиалгын дүн
      </h3>

      <div className="flex justify-between mb-2">
        <span>Нийт</span>
        <span>₮55,500</span>
      </div>

      <div className="flex justify-between mb-2">
        <span>Хүргэлт</span>
        <span>₮5,000</span>
      </div>

      <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
        <span>Нийт төлөх</span>
        <span>₮60,500</span>
      </div>

      <button className="w-full mt-4 py-2 bg-green-600 text-white rounded-lg">
        Захиалах
      </button>
    </div>
  );
}

export default CartSummary;