import { formatCurrency } from "../lib/utils";

interface OffersSectionProps {
  products: any[];
  onProductClick: (product: any) => void;
}

export function OffersSection({ products, onProductClick }: OffersSectionProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="mt-8 px-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400">
          Ofertas
        </h2>
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-600">
          Até{" "}
          {Math.max(
            ...products.map((p) =>
              p.comparePrice && p.comparePrice > p.price
                ? Math.round(100 - (p.price / p.comparePrice) * 100)
                : 0,
            ),
          )}
          % off
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {products.map((product) => {
          const hasDiscount =
            product.comparePrice && product.comparePrice > product.price;
          const discountPercent = hasDiscount
            ? Math.round(100 - (product.price / product.comparePrice) * 100)
            : 0;

          return (
            <button
              key={product._id}
              onClick={() => onProductClick(product)}
              className="flex w-40 flex-shrink-0 flex-col rounded-2xl border border-zinc-100 bg-white/80 p-2 text-left shadow-sm backdrop-blur"
            >
              <div className="relative mb-2 aspect-square w-full overflow-hidden rounded-xl bg-zinc-100">
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {hasDiscount && (
                  <div className="absolute left-2 top-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-white">
                    -{discountPercent}%
                  </div>
                )}
              </div>

              <p className="line-clamp-2 text-[11px] font-semibold text-zinc-800">
                {product.name}
              </p>

              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-sm font-black text-zinc-900">
                  {formatCurrency(product.price)}
                </span>
                {hasDiscount && (
                  <span className="text-[10px] text-zinc-400 line-through">
                    {formatCurrency(product.comparePrice)}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

