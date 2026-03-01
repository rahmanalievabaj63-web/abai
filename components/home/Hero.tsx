import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-[600px] flex items-center">
    
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Trailer"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>


      <div className="relative max-w-[1200px] mx-auto px-4 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          BUILT FOR THE LONG HAUL
        </h1>
        <p className="max-w-xl text-lg opacity-90 mb-6">
          Premium quality trailers engineered for durability and performance.
        </p>

        <div className="flex gap-4">
          <button className="bg-orange-500 px-6 py-3 rounded-md font-semibold">
            View Products
          </button>
          <button className="border border-white px-6 py-3 rounded-md">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}