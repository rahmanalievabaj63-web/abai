export default function Stats() {
  const stats = [
    { number: "40+", label: "Years Experience" },
    { number: "5000+", label: "Trailers Delivered" },
    { number: "ISO 9001", label: "Certified Quality" },
  ];

  return (
    <section className="bg-[#0D1B4C] text-white py-10">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {stats.map((item, index) => (
          <div key={index}>
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">
              {item.number}
            </h3>
            <p className="text-sm opacity-80">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}