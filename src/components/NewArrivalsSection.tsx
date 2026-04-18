import { formatCurrency } from "../lib/utils";

interface NewArrivalsSectionProps {
  products: any[];
  onProductClick: (product: any) => void;
}

export function NewArrivalsSection({
  products,
  onProductClick,
}: NewArrivalsSectionProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="mt-10 px-4">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400">
          Novidades
        </h2>
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
          Chegou agora
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        {products.map((product) => (
          <button
            key={product._id}
            onClick={() => onProductClick(product)}
            className="text-left"
          >
            <div className="relative mb-2 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-100">
              <div className="flex h-full w-full overflow-x-auto snap-x snap-mandatory">
                {(product.images ?? []).map((src: string, idx: number) => (
                  <div
                    key={idx}
                    className="h-full w-full flex-shrink-0 snap-center"
                  >
                    <img
                      src={src}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-zinc-900">
                Novo
              </span>
            </div>
            <p className="line-clamp-2 text-[11px] font-semibold text-zinc-800">
              {product.name}
            </p>
            <p className="mt-1 text-sm font-black text-zinc-900">
              {formatCurrency(product.price)}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}

