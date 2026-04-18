import { useState } from "react";
import { X, Heart, ShoppingCart } from "lucide-react";
import { AddToCartButton } from "./AddToCartButton";
import { BuyNowButton } from "./BuyNowButton";
import { ProductMediaCarousel } from "./ProductMediaCarousel";
import { useFavorites } from "../store/useFavorites";
import { useCart } from "../store/useCart";
import { useCartUI } from "../store/useCartUI";
import { formatCurrency } from "../lib/utils";

interface ProductModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const { toggleFavorite, isFavorite } = useFavorites();
  const cartCount = useCart((state) => state.getItemCount());
  const [justAdded, setJustAdded] = useState(false);
  const openCart = useCartUI((state) => state.open);

  if (!isOpen || !product) return null;

  const isFav = isFavorite(product._id);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white md:relative md:inset-auto md:h-auto md:w-full">
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-4 md:hidden">
        <button onClick={onClose}>
          <X className="h-6 w-6" />
        </button>
        <span className="font-semibold">Detalhes do Produto</span>
        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              toggleFavorite({
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.images[0],
              })
            }
          >
            <Heart
              className={`h-6 w-6 ${
                isFav ? "fill-red-500 text-red-500" : ""
              }`}
            />
          </button>
          <button className="relative" onClick={openCart}>
            <ShoppingCart className="h-6 w-6 text-black" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-black text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto md:flex-row md:gap-8">
        {/* Media carousel */}
        <div className="w-full md:w-1/2">
          <div className="aspect-square w-full overflow-hidden">
            <ProductMediaCarousel media={product.images ?? []} />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col p-6 md:w-1/2 md:p-0">
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="mt-2 text-gray-600">{product.description}</p>
          <p className="mt-4 text-3xl font-bold text-primary">
            {formatCurrency(product.price)}
          </p>

          {/* Variants */}
          {product.variants.map((variant: any) => (
            <div key={variant.name} className="mt-6">
              <h3 className="text-sm font-medium text-gray-900">{variant.name}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {variant.options.map((option: string) => (
                  <button
                    key={option}
                    onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: option }))}
                    className={`rounded-md border px-4 py-2 text-sm font-medium ${
                      selectedVariants[variant.name] === option
                        ? "border-primary bg-primary text-white"
                        : "border-gray-200 bg-white text-gray-900 hover:border-gray-300"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Actions */}
          <div className="mt-8 flex items-center gap-3">
            <AddToCartButton
              item={{
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                variant: selectedVariants,
              }}
              iconOnly
              className="w-12 h-12 rounded-full bg-white text-black border border-black p-0"
              onAdded={() => {
                setJustAdded(true);
                setTimeout(() => setJustAdded(false), 2000);
              }}
            />
            <BuyNowButton
              item={{
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                variant: selectedVariants,
              }}
              className="flex-1"
            />
          </div>

          {justAdded && (
            <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Produto adicionado ao carrinho com sucesso!
            </div>
          )}

          {/* Social Tabs Mock */}
          <div className="mt-10 border-t pt-6">
            <div className="flex gap-4 border-b">
              <button className="border-b-2 border-primary pb-2 font-medium">Comentários</button>
              <button className="pb-2 font-medium text-gray-500">Especificações</button>
            </div>
            <div className="mt-4 space-y-4">
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-full bg-gray-200" />
                <div>
                  <p className="text-sm font-bold">João Silva</p>
                  <p className="text-sm text-gray-600">Produto excelente! Chegou muito rápido.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-full bg-gray-200" />
                <div>
                  <p className="text-sm font-bold">Maria Souza</p>
                  <p className="text-sm text-gray-600">Adorei a qualidade do material.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
