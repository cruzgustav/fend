import { useState } from "react";
import { StoryView } from "./StoryView";

interface ProductStoriesProps {
  products: any[];
  onProductClick?: (product: any) => void;
}

export function ProductStories({ products, onProductClick }: ProductStoriesProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const featured = products.filter((p) => p.isFeatured);

  const handleNext = () => {
    if (selectedIndex !== null && selectedIndex < featured.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    } else {
      setSelectedIndex(null);
    }
  };

  const handlePrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  return (
    <div className="py-6">
      <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {featured.map((product, index) => (
          <button
            key={product._id}
            onClick={() => setSelectedIndex(index)}
            className="flex flex-shrink-0 flex-col items-center gap-1 focus:outline-none"
          >
            <div className="relative h-20 w-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 to-fuchsia-600">
              <div className="h-full w-full overflow-hidden rounded-full border-2 border-white">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <span className="max-w-[80px] truncate text-xs font-medium">
              {product.name}
            </span>
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black md:bg-black/90">
          <StoryView
            product={featured[selectedIndex]}
            onClose={() => setSelectedIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
            onProductClick={onProductClick}
          />
        </div>
      )}
    </div>
  );
}
