import { ShieldCheck, Wrench, Award, Truck } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Safety First",
      desc: "Built with advanced safety standards",
    },
    {
      icon: <Wrench size={32} />,
      title: "Advanced Manufacturing",
      desc: "Precision engineering process",
    },
    {
      icon: <Award size={32} />,
      title: "ISO 9001 Certified",
      desc: "International quality standards",
    },
    {
      icon: <Truck size={32} />,
      title: "Durability",
      desc: "Designed for long haul transport",
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-4 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <div className="text-orange-500 mb-4">{item.icon}</div>
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}