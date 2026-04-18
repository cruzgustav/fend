import { useState, useEffect } from "react";

const MESSAGES = [
  "🚚 FRETE GRÁTIS EM COMPRAS ACIMA DE R$ 199",
  "🎁 USE O CUPOM: PRIMEIRACOMPRA E GANHE 10% OFF",
  "💳 PARCELE EM ATÉ 12X SEM JUROS",
  "⚡ OFERTAS RELÂMPAGO: SÓ HOJE!",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black text-white py-1.5 overflow-hidden relative h-8 flex items-center justify-center">
      {MESSAGES.map((msg, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
            i === index ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          <span className="text-[9px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
            {msg}
          </span>
        </div>
      ))}
    </div>
  );
}
