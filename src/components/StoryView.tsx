import { useState, useEffect } from "react";
import { X, Heart, MessageCircle, Share2, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useFavorites } from "../store/useFavorites";
import { formatCurrency } from "../lib/utils";
import { ProductMediaCarousel } from "./ProductMediaCarousel";

interface StoryViewProps {
  product: any;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onProductClick?: (product: any) => void;
}

export function StoryView({ product, onClose, onNext, onPrev, onProductClick }: StoryViewProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [progress, setProgress] = useState(0);

  const isFav = isFavorite(product._id);

  // Auto-advance progress bar
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 50);
    return () => clearInterval(timer);
  }, [product]);

  return (
    <div className="fixed inset-0 z-[100] bg-black text-white md:max-w-md md:mx-auto md:relative md:rounded-xl md:overflow-hidden md:h-[80vh] md:my-auto">
      
      {/* 1. FUNDO BLUR CINEMATOGRÁFICO (CORRIGIDO) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">
        {/* opacity-60 em vez de brightness garante que a cor vaze com força, 
            e transform-gpu força a placa de vídeo do celular a renderizar o blur sem travar */}
        <img 
          src={product.images[0]} 
          alt="background" 
          className="w-full h-full object-cover blur-[40px] opacity-60 scale-125 transform-gpu"
        />
      </div>

      {/* 2. IMAGEM PRINCIPAL (AGORA EM TELA CHEIA E NO CENTRO EXATO) */}
      {/* Usamos [&_.bg-zinc-100] para caçar e destruir qualquer fundo cinza que exista dentro do Carousel */}
      <div className="absolute inset-0 z-10 w-full h-full [&_.bg-zinc-100]:!bg-transparent [&_.bg-zinc-100]:!rounded-none [&_img]:!object-contain [&_video]:!object-contain">
        <ProductMediaCarousel media={product.images ?? []} />
      </div>

      {/* 3. OVERLAYS (CABEÇALHO E RODAPÉ FLUTUANDO POR CIMA DA IMAGEM) */}
      <div className="absolute inset-0 z-20 flex flex-col pointer-events-none justify-between">
        
        {/* Header Flutuante */}
        <div className="pointer-events-auto bg-gradient-to-b from-black/80 via-black/40 to-transparent pt-4 pb-8">
          <div className="flex gap-1 p-2">
            <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden shadow-sm">
              <div 
                className="h-full bg-white transition-all duration-50" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-4 mt-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="drop-shadow-md">
                <p className="text-sm font-bold">{product.name}</p>
                <p className="text-[10px] opacity-90 uppercase tracking-widest font-semibold">Destaque</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors drop-shadow-md">
              <X className="h-7 w-7" />
            </button>
          </div>
        </div>

        {/* Footer Flutuante */}
        <div className="pointer-events-auto bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-32">
          <div className="flex items-end justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-xl font-bold drop-shadow-md">{product.name}</h2>
              <p className="text-sm line-clamp-2 opacity-90 mt-1 drop-shadow-md">{product.description}</p>
              <p className="text-2xl font-black mt-2 text-primary drop-shadow-md">
                {formatCurrency(product.price)}
              </p>
            </div>
            
            <div className="flex flex-col gap-6 items-center">
              <button 
                  onClick={() => toggleFavorite({ id: product._id, name: product.name, price: product.price, image: product.images[0] })}
                  className="flex flex-col items-center gap-1 transition-transform active:scale-90"
              >
                <Heart className={`h-8 w-8 drop-shadow-md ${isFav ? "fill-red-500 text-red-500" : ""}`} />
                <span className="text-[10px] font-bold drop-shadow-md">Amei</span>
              </button>
              <button className="flex flex-col items-center gap-1 transition-transform active:scale-90">
                <MessageCircle className="h-8 w-8 drop-shadow-md" />
                <span className="text-[10px] font-bold drop-shadow-md">12</span>
              </button>
              <button className="flex flex-col items-center gap-1 transition-transform active:scale-90">
                <Share2 className="h-8 w-8 drop-shadow-md" />
                <span className="text-[10px] font-bold drop-shadow-md">Enviar</span>
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              if (onProductClick) {
                onProductClick(product);
              }
              onClose();
            }}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-white py-4 font-black text-black transition-transform active:scale-95 shadow-lg"
          >
            <ShoppingBag className="h-5 w-5" />
            QUERO ESTE PRODUTO
          </button>
        </div>
      </div>

      {/* 4. ÁREAS DE CLIQUE (Z-30 PARA FICAR POR CIMA DA IMAGEM MAS DEBAIXO DO HEADER/FOOTER) */}
      <div className="absolute inset-y-32 inset-x-0 z-30 flex">
        <div className="w-1/3 h-full cursor-pointer" onClick={onPrev} />
        <div className="w-1/3 h-full" />
        <div className="w-1/3 h-full cursor-pointer" onClick={onNext} />
      </div>

      {/* Desktop Nav Arrows */}
      <button onClick={onPrev} className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 z-40">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button onClick={onNext} className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 z-40">
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}