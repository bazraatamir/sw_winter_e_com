function Features() {
  const items = [
    "🚚 Өдөр бүр хүргэлт",
    "🌱 Баталгаат органик",
    "👨‍🌾 Шууд фермерээс",
    "✔️ Чанар баталгаа",
    "📞 24/7 дэмжлэг",
  ];

  return (
    <div className="w-[60%] m-auto flex justify-between text-sm text-gray-600 py-4">
      {items.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
}

export default Features;