import { useCart } from "../store/useCart";
import type { CartItem } from "../store/useCart";
import { useNavigate } from "@tanstack/react-router";

interface BuyNowButtonProps {
  item: Omit<CartItem, "quantity">;
  quantity?: number;
  className?: string;
}

export function BuyNowButton({ item, quantity = 1, className }: BuyNowButtonProps) {
  const addItem = useCart((state) => state.addItem);
  const navigate = useNavigate();

  const handleBuyNow = () => {
    addItem({ ...item, quantity });
    navigate({ to: "/checkout" });
  };

  return (
    <button
      onClick={handleBuyNow}
      className={`flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 active:scale-95 ${className}`}
    >
      Comprar Agora
    </button>
  );
}
