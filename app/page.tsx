import Image from "next/image";

// Placeholder house data
const houses = [
  {
    id: 1,
    name: "KAMIMEGURO KOMINKA",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 2,
    name: "JARDIN PRIM",
    location: "Juarez, Mexico City, Mexico",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 3,
    name: "M33",
    location: "Seattle, Washington, USA",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 4,
    name: "CASA BOSQUES PENSION",
    location: "Mexico City, Mexico",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 5,
    name: "LA COLORADA DE TACUBAYA",
    location: "Mexico City, Mexico",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 6,
    name: "HARRY'S GUEST HOUSE",
    location: "Los Angeles, CA, USA",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 7,
    name: "GJELINA HOTEL",
    location: "Venice Beach, CA, USA",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 8,
    name: "GJUSTA APARTMENT",
    location: "Venice Beach, CA, USA",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=400&fit=crop&crop=center"
  },
  {
    id: 9,
    name: "ESTUDIO YAZBEK",
    location: "Mexico City, Mexico",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop&crop=center"
  }
];

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#2c2c2c]">
      {/* Header */}
      <header className="pt-16 pb-12">
        <div className="max-w-6xl mx-auto px-8">
          {/* Brand Name and Tagline */}
          <div className="text-center">
            <h1 className="text-7xl md:text-8xl font-bold tracking-[-0.03em] lowercase mb-2 leading-none">
              houses
            </h1>
            <p className="text-md font-normal italic max-w-3xl mx-auto leading-relaxed text-[#4a4a4a] mb-16">
              A relationship based collection of places that honor history, locale, and artisanship.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex justify-center items-center mb-8">
            <a href="#" className="text-sm font-bold tracking-[0.15em] uppercase hover:opacity-60 transition-opacity duration-300 mx-8">
              PLACES
            </a>
            <a href="#" className="text-sm font-bold tracking-[0.15em] uppercase hover:opacity-60 transition-opacity duration-300 mx-8">
              LATEST
            </a>
            <a href="#" className="text-sm font-bold tracking-[0.15em] uppercase hover:opacity-60 transition-opacity duration-300 mx-8">
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content - Mosaic Grid */}
      <main className="max-w-6xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {houses.map((house) => (
            <div key={house.id} className="group cursor-pointer border border-gray-200 p-4">
              <div className="aspect-square bg-gray-100 overflow-hidden mb-6 group-hover:opacity-85 transition-opacity duration-500">
                <Image
                  src={house.image}
                  alt={house.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-bold tracking-[0.1em] uppercase mb-1 leading-tight">
                  {house.name}
                </h3>
                <p className="text-sm font-normal text-[#666]">
                  {house.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-300 py-10">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex justify-between items-center text-sm font-normal">
            <div className="flex space-x-8">
              <a href="#" className="hover:opacity-60 transition-opacity duration-300">
                privacy policy
              </a>
              <a href="#" className="hover:opacity-60 transition-opacity duration-300">
                terms + conditions
              </a>
              <a href="#" className="hover:opacity-60 transition-opacity duration-300">
                instagram
              </a>
            </div>
            <div className="text-[#666]">
              © {currentYear} houses
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
