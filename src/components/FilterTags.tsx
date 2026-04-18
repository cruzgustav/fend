import { useState } from "react";
import { Grid, Tag, Star, Percent } from "lucide-react";

const TAGS = [
  { id: "all", label: "Tudo", icon: Grid },
  { id: "Roupas", label: "Roupas", icon: Tag },
  { id: "Eletrônicos", label: "Tech", icon: Tag },
  { id: "premium", label: "Premium", icon: Star },
  { id: "off", label: "Ofertas", icon: Percent },
];

interface FilterTagsProps {
  activeTag: string;
  onTagChange: (id: string) => void;
}

export function FilterTags({ activeTag, onTagChange }: FilterTagsProps) {
  const PAGE_SIZE = 4;
  const totalPages = Math.ceil(TAGS.length / PAGE_SIZE);

  const [page, setPage] = useState(0);

  const startIndex = page * PAGE_SIZE;
  const visibleTags = TAGS.slice(startIndex, startIndex + PAGE_SIZE);

  const canGoPrev = page > 0;
  const canGoNext = page < totalPages - 1;

  return (
    <div className="z-30 border-b border-zinc-100 bg-[var(--background)]">
      <div className="flex w-full items-stretch">
        {/* Botão anterior */}
        <button
          type="button"
          onClick={() => canGoPrev && setPage((p) => Math.max(0, p - 1))}
          disabled={!canGoPrev}
          className="w-8 flex items-center justify-center text-[10px] font-black uppercase tracking-tighter text-zinc-400 disabled:opacity-20"
        >
          {"<"}
        </button>

        {/* Página atual de categorias (4 por vez) */}
        <div className="flex-1 flex">
          {visibleTags.map((tag) => {
          const Icon = tag.icon;
          const isActive = activeTag === tag.id;
          return (
            <button
              key={tag.id}
              onClick={() => onTagChange(tag.id)}
              className="flex-1 min-w-[80px] py-3 flex flex-col items-center gap-1 transition-all relative"
            >
              <Icon 
                className={`h-5 w-5 transition-colors ${
                  isActive ? "text-black" : "text-zinc-300"
                }`} 
              />
              <span 
                className={`text-[9px] font-black uppercase tracking-tighter transition-colors ${
                  isActive ? "text-black" : "text-zinc-400"
                }`}
              >
                {tag.label}
              </span>

              {/* Instagram-style Active Indicator Line */}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black animate-in fade-in duration-300" />
              )}
            </button>
          );
          })}
        </div>

        {/* Botão próximo */}
        <button
          type="button"
          onClick={() => canGoNext && setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={!canGoNext}
          className="w-8 flex items-center justify-center text-[10px] font-black uppercase tracking-tighter text-zinc-400 disabled:opacity-20"
        >
          {">"}
        </button>
      </div>
    </div>
  );
}
