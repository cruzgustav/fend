import { useState, useEffect, useCallback } from "react";

interface Collection {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description?: string | null;
}

interface BannerCarouselProps {
  collections: Collection[];
  onCollectionClick: (slug: string) => void;
}

export function BannerCarousel({ collections, onCollectionClick }: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      collections.length === 0 ? 0 : (prevIndex + 1) % collections.length,
    );
  }, [collections.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      collections.length === 0 ? 0 : (prevIndex - 1 + collections.length) % collections.length,
    );
  };

  useEffect(() => {
    if (collections.length <= 1) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, collections.length]);

  if (!collections || collections.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden py-2">
      <div 
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(calc(-${currentIndex * 88}% + 6%))` }}
      >
        {collections.map((collection, index) => (
          <div
            key={collection.id}
            className={`relative flex-shrink-0 w-[88%] px-1.5 transition-all duration-500 ${
              index === currentIndex ? "scale-100 opacity-100" : "scale-[0.97] opacity-40"
            }`}
          >
            <div className="relative h-44 md:h-64 w-full overflow-hidden rounded-3xl shadow-lg bg-zinc-100">
              {/* Imagem de Fundo */}
              <img
                src={collection.image || ""}
                alt={collection.name}
                className="h-full w-full object-cover"
              />
              
              {/* Gradiente igual ao original para dar leitura */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Conteúdo posicionado embaixo */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8">
                <h2 className="text-sm md:text-xl font-bold text-white mb-1 uppercase tracking-tight drop-shadow-md">
                  {collection.name}
                </h2>
                {collection.description && (
                  <p className="text-[10px] md:text-xs text-white/80 mb-3 line-clamp-1 max-w-[85%]">
                    {collection.description}
                  </p>
                )}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onCollectionClick(collection.slug);
                  }}
                  className="w-fit bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all active:scale-95"
                >
                  Ver Coleção
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Áreas de toque laterais */}
      <div className="absolute inset-y-0 left-0 w-[15%] z-10 cursor-pointer" onClick={prevSlide} />
      <div className="absolute inset-y-0 right-0 w-[15%] z-10 cursor-pointer" onClick={nextSlide} />

      {/* Dots mais discretos */}
      <div className="mt-4 flex justify-center gap-1.5">
        {collections.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentIndex ? "w-5 bg-black" : "w-1 bg-zinc-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}