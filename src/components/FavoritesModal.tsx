import { X, ShoppingCart, Trash2 } from "lucide-react";
import { useFavorites } from "../store/useFavorites";
import { useCart } from "../store/useCart";
import { formatCurrency } from "../lib/utils";

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FavoritesModal({ isOpen, onClose }: FavoritesModalProps) {
  const { items, toggleFavorite } = useFavorites();
  const addItem = useCart((state) => state.addItem);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-xl font-bold">Favoritos</h2>
        <button onClick={onClose}>
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-gray-500">
            <ShoppingCart className="h-16 w-16 opacity-20" />
            <p>Sua lista de favoritos está vazia.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-primary font-bold">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        addItem({ ...item, quantity: 1 });
                        alert("Adicionado ao carrinho!");
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-md bg-black px-4 py-2 text-sm text-white"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add ao Carrinho
                    </button>
                    <button
                      onClick={() => toggleFavorite(item)}
                      className="flex items-center justify-center rounded-md border p-2 text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
