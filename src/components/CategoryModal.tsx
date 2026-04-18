import { X, ArrowRight } from "lucide-react";
import { formatCurrency } from "../lib/utils";
import { useMemo } from "react";

interface CategoryModalProps {
  category: string;
  products: any[];
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: any) => void;
}

export function CategoryModal({ category, products, isOpen, onClose, onProductClick }: CategoryModalProps) {
  
  const filteredProducts = useMemo(() => {
    if (!category || !products) return [];

    const normalize = (str: string) => 
      str.normalize("NFD")
         .replace(/[\u0300-\u036f]/g, "")
         .toLowerCase()
         .trim();

    const searchSlug = normalize(category);

    return products.filter((p) => {
      const inCollection = Array.isArray(p.collections) && 
                           p.collections.some((c: any) => {
                             const colSlug = normalize(c.slug || "");
                             const colId = normalize(c.id || "");
                             return colSlug === searchSlug || colId === searchSlug;
                           });
      
      const productCat = normalize(p.category || "");
      const productCatId = normalize(p.categoryId || "");
      const isSameCategory = productCat === searchSlug || productCatId === searchSlug;

      return inCollection || isSameCategory;
    });
  }, [category, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Header Original */}
      <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tighter italic">
            {category.replace(/-/g, ' ')}
          </h2>
          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
            {filteredProducts.length} {filteredProducts.length === 1 ? "item disponível" : "itens disponíveis"}
          </p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Lista em Grade (Grid) */}
      <div className="flex-1 overflow-y-auto p-4 bg-zinc-50/30">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-2">
            <p className="font-medium tracking-tight">Nenhum produto encontrado nesta seleção.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8">
            {filteredProducts.map((product) => (
              <div 
                key={product._id || product.id} 
                className="group flex flex-col gap-3"
                onClick={() => onProductClick(product)}
              >
                {/* Imagem do Card - Agora com bordas mais suaves e sombra leve */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-white border border-zinc-100 shadow-sm">
                  <img 
                    src={Array.isArray(product.images) ? product.images[0] : product.images} 
                    alt={product.name} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {product.isNew && (
                    <div className="absolute top-3 right-3 bg-black text-white px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter shadow-lg">
                      NEW
                    </div>
                  )}
                </div>
                
                {/* Informações Organizadas */}
                <div className="flex flex-col px-1 gap-1">
                  <h3 className="text-sm font-black tracking-tight leading-tight uppercase italic text-zinc-900 line-clamp-1">
                    {product.name}
                  </h3>
                  
                  <div className="flex flex-col">
                    <span className="text-lg font-black text-zinc-900 tracking-tighter">
                      {formatCurrency(product.price)}
                    </span>
                    {product.comparePrice && product.comparePrice > product.price && (
                      <span className="text-[10px] text-zinc-300 line-through font-bold">
                        {formatCurrency(product.comparePrice)}
                      </span>
                    )}
                  </div>

                  {/* Botão de ação discreto mas elegante */}
                  <div className="mt-1 flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-black transition-colors">
                    Ver detalhes <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Original */}
      <div className="p-6 bg-white text-center border-t border-zinc-100">
          <p className="text-[9px] font-black text-zinc-300 uppercase tracking-[0.3em]">Vortek Ecosystem</p>
      </div>
    </div>
  );
}