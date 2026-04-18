import { Search } from "lucide-react";
import { useState } from "react";

export function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="px-4 py-2">
      <div className="relative flex items-center bg-zinc-100 rounded-2xl px-4 py-3 transition-all focus-within:bg-zinc-200 focus-within:ring-2 focus-within:ring-black/5">
        <Search className="h-5 w-5 text-zinc-400 shrink-0" />
        <input
          type="text"
          placeholder="O que você está procurando hoje?"
          className="bg-transparent border-none outline-none text-sm w-full text-black placeholder:text-zinc-500 ml-3 font-medium"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
            <button onClick={() => setQuery("")} className="text-[10px] font-bold text-zinc-400 hover:text-black uppercase tracking-tighter">
                Limpar
            </button>
        )}
      </div>
    </div>
  );
}
