import { useCart } from "../store/useCart";
import type { CartItem } from "../store/useCart";
import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
  item: Omit<CartItem, "quantity">;
  quantity?: number;
  className?: string;
  iconOnly?: boolean;
  onAdded?: () => void;
}

export function AddToCartButton({
  item,
  quantity = 1,
  className,
  iconOnly = false,
  onAdded,
}: AddToCartButtonProps) {
  const addItem = useCart((state) => state.addItem);

  const handleAdd = () => {
    addItem({ ...item, quantity });
    if (onAdded) onAdded();
  };

  const baseClasses = iconOnly
    ? "flex items-center justify-center gap-2 rounded-lg bg-white text-black border border-black px-3 py-3"
    : "flex items-center justify-center gap-2 rounded-lg bg-primary text-white px-6 py-3 font-semibold";

  return (
    <button
      onClick={handleAdd}
      className={`${baseClasses} transition-opacity hover:opacity-90 active:scale-95 ${className ?? ""}`}
    >
      <ShoppingCart className="h-5 w-5" />
      {!iconOnly && "Adicionar ao Carrinho"}
    </button>
  );
}
