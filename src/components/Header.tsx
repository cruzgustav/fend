import { ShoppingCart, Heart, Trash2, X, Search } from "lucide-react";
import { useState } from "react";
import { useCart } from "../store/useCart";
import { useFavorites } from "../store/useFavorites";
import { FavoritesModal } from "./FavoritesModal";
import { formatCurrency } from "../lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { useCartUI } from "../store/useCartUI";

export function Header({ storeName, ownerName, logoUrl }: { storeName: string; ownerName?: string; logoUrl?: string }) {
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const isCartOpen = useCartUI((state) => state.isOpen);
  const openCart = useCartUI((state) => state.open);
  const closeCart = useCartUI((state) => state.close);
  
  const cartCount = useCart((state) => state.getItemCount());
  const cartItems = useCart((state) => state.items);
  const cartTotal = useCart((state) => state.getTotal());
  const updateQuantity = useCart((state) => state.updateQuantity);
  const removeItem = useCart((state) => state.removeItem);
  
  const favoritesCount = useFavorites((state) => state.items.length);
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100 px-4 h-20 flex items-center transition-all duration-300">
        <div className="flex items-center justify-between w-full">
          
          {/* Left Section: Avatar + Store Info */}
          <div className="flex items-center gap-3">
            {logoUrl && (
              <div className="h-12 w-12 overflow-hidden rounded-full border border-gray-100 shrink-0 shadow-sm">
                <img src={logoUrl} alt={storeName} className="h-full w-full object-cover" />
              </div>
            )}
            
            <div className="flex flex-col items-start">
              <h1 className="text-lg font-black uppercase tracking-tighter leading-none">{storeName}</h1>
              {ownerName && (
                <span className="text-[10px] text-zinc-400 font-medium mt-1 uppercase tracking-wider">por {ownerName}</span>
              )}
            </div>
          </div>

          {/* Right Icons: Favorites, Cart */}
          <div className="flex items-center gap-2">
            <button onClick={() => setIsFavoritesOpen(true)} className="relative p-2">
              <Heart className={`h-6 w-6 ${favoritesCount > 0 ? "fill-red-500 text-red-500" : "text-black"}`} />
              {favoritesCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
            
            <button onClick={openCart} className="relative p-2">
              <ShoppingCart className="h-6 w-6 text-black" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-black text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <FavoritesModal isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} />

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[80] bg-white flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-bold">Meu Carrinho</h2>
            <button onClick={closeCart}>
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-gray-500">
                <p>Seu carrinho está vazio.</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={`${item.id}-${JSON.stringify(item.variant)}`} className="flex gap-4 border-b pb-4">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <h3 className="font-semibold text-sm">{item.name}</h3>
                      <button onClick={() => removeItem(item.id, item.variant)} className="text-gray-400">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.variant && (
                      <p className="text-xs text-gray-500">
                        {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(", ")}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border rounded">
                        <button 
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1), item.variant)}
                          className="px-2 py-1 text-lg"
                        >-</button>
                        <span className="px-2 text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                          className="px-2 py-1 text-lg"
                        >+</button>
                      </div>
                      <p className="font-bold">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-4 border-t space-y-4">
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <button
                className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg"
                onClick={() => {
                  closeCart();
                  navigate({ to: "/checkout" });
                }}
              >
                Finalizar Compra
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
