import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const images = [
  // Portraits
  "https://tiimg.tistatic.com/fp/1/008/901/handmade-painting-237.jpg",
  "https://i.pinimg.com/736x/31/26/4d/31264d2717af37bd57b33221e7463595.jpg",
  "https://m.media-amazon.com/images/I/81YCVM+H-LL._AC_UF894,1000_QL80_.jpg",

  // Jerseys / Design
  "https://m.media-amazon.com/images/I/81IVIIDOLaL._AC_UF894,1000_QL80_.jpg",
  "https://www.copycatz.in/wp-content/uploads/2025/11/argentina-home-2025-26-football-jersey-.jpg",
  "https://i.pinimg.com/736x/34/5b/af/345baf1a35a76b56209c3d2959624c00.jpg",

  // Illustrations / Posters
  "https://varthana.com/school/wp-content/uploads/2023/01/B124.jpg",
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

  // Dark / Moody
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",

  // Wide & Tall mix
  "https://static.wixstatic.com/media/66a994_6a41aa021e1a4b93bce5bb5a587f4856~mv2.jpeg/v1/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/66a994_6a41aa021e1a4b93bce5bb5a587f4856~mv2.jpeg",
  "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
  "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99",

  // Extra for density
  "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb",
  "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  "https://www.copycatz.in/wp-content/uploads/2023/04/brazil-black-special-world-cup-jersey.jpeg",
];

export default function Gallery() {
  return (
    <>
      <Navbar />

      <section className="bg-dark min-h-screen pt-28 pb-20">
        <div className="max-w-[1400px] mx-auto px-6">

          {/* HEADER BAR */}
          <div className="bg-[#151a21] rounded-xl px-8 py-6 mb-10">
            <h1 className="text-white text-3xl font-extrabold">
              Gallery
            </h1>
          </div>

          {/* MASONRY GRID */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {images.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl bg-[#0f141b]"
              >
                <img
                  src={`${img}?auto=format&fit=crop&w=800`}
                  alt={`gallery-${index}`}
                  className="w-full h-auto object-cover transition duration-300 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
