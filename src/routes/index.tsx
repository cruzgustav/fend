import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Header } from "../components/Header";
import { SearchBar } from "../components/SearchBar";
import { FilterTags } from "../components/FilterTags";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { ProductStories } from "../components/ProductStories";
import { BannerCarousel } from "../components/BannerCarousel";
import { ProductModal } from "../components/ProductModal";
import { CategoryModal } from "../components/CategoryModal";
import { StoreInfo } from "../components/StoreInfo";
import { OffersSection } from "../components/OffersSection";
import { NewArrivalsSection } from "../components/NewArrivalsSection";
import { HomeSkeleton } from "../components/HomeSkeleton";
import { useState, useMemo, useEffect } from "react";
import { formatCurrency } from "../lib/utils";
import {
  fetchStoreCustomization,
  fetchStoreProducts,
} from "../lib/backend";

const EMPTY_ARRAY: any[] = [];

export const Route = createFileRoute("/")({
  component: () => (
    <React.Suspense fallback={<HomeSkeleton />}>
      <HomePage />
    </React.Suspense>
  ),
});

function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 1. Busca os dados da loja e customização
  const { data: storeResponse } = useSuspenseQuery({
    queryKey: ["storeCustomization"],
    queryFn: fetchStoreCustomization,
  });

  // 2. Extração dos dados
  const { store, customization, collections } = useMemo(() => {
    const s = storeResponse?.store || storeResponse || {};
    const colls = Array.isArray(s.collections) ? s.collections : EMPTY_ARRAY;

    return {
      store: s,
      customization: s.customization || s || {},
      collections: colls
    };
  }, [storeResponse]);

  // 3. Busca os produtos
  const { data: productsData } = useSuspenseQuery({
    queryKey: ["storeProducts"],
    queryFn: fetchStoreProducts,
  });

  const products = useMemo(() => {
    return Array.isArray(productsData) ? productsData : productsData?.products || EMPTY_ARRAY;
  }, [productsData]);

  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState("all");

  const primaryColor = customization?.primaryColor || "#000000";
  const backgroundColor = customization?.backgroundColor || "#ffffff";
  const textColor = customization?.textColor || "#000000";

  const cssVars = useMemo(
    () =>
      ({
        "--primary": primaryColor,
        "--background": backgroundColor,
        "--text": textColor,
      } as React.CSSProperties),
    [primaryColor, backgroundColor, textColor]
  );

  const featuredProducts = useMemo(
    () => products.filter((p: any) => p.isFeatured),
    [products],
  );

  // CORREÇÃO: Função para abrir o modal da coleção
  const handleCollectionClick = (slug: string) => {
    // Definimos a categoria selecionada para o slug da coleção
    // Isso fará o CategoryModal abrir automaticamente
    setSelectedCategory(slug);
    
    // Opcional: Log para conferir se o slug está correto
    console.log("Abrindo Modal da Coleção:", slug);
  };

  const storyProducts = useMemo(() => products.slice(0, 10), [products]);

  const filteredProducts = useMemo(() => {
    if (activeTag === "all") return products;
    if (activeTag === "premium") return featuredProducts;
    if (activeTag === "off") return products.filter((p: any) => p.comparePrice && p.comparePrice > p.price);
    
    return products.filter((p: any) => 
      p.category === activeTag || 
      p.categoryId === activeTag ||
      (Array.isArray(p.collections) && p.collections.some((c: any) => c.slug === activeTag))
    );
  }, [products, activeTag, featuredProducts]);

  const offerProducts = useMemo(
    () => products.filter((p: any) => p.comparePrice && p.comparePrice > p.price),
    [products]
  );

  const newProducts = useMemo(() => {
    const explicitNew = products.filter((p: any) => p.isNew);
    return explicitNew.length > 0 ? explicitNew.slice(0, 4) : products.slice(0, 4);
  }, [products]);

  return (
    <div
      style={cssVars}
      className="min-h-screen bg-[var(--background)] text-[var(--text)] font-sans"
    >
      <AnnouncementBar />

      <Header 
        storeName={store?.name || customization?.storeName || "Vitrine"} 
        ownerName={customization?.ownerName}
        logoUrl={store?.logo || customization?.logoUrl}
      />

      <main className="pb-20 max-w-7xl mx-auto w-full px-0 md:px-4">
        <SearchBar />
        
        <ProductStories
          products={storyProducts}
          onProductClick={(product) => setSelectedProduct(product)}
        />

        {/* BANNER CAROUSEL */}
        {mounted && collections.length > 0 && (
          <BannerCarousel
            collections={collections}
            onCollectionClick={handleCollectionClick}
          />
        )}

        <OffersSection
          products={offerProducts}
          onProductClick={(product) => setSelectedProduct(product)}
        />

        <NewArrivalsSection
          products={newProducts}
          onProductClick={(product) => setSelectedProduct(product)}
        />

        <div id="products-grid" className="mt-12">
          <FilterTags activeTag={activeTag} onTagChange={setActiveTag} />

          <div className="px-4 mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 md:gap-x-6 gap-y-10">
              {filteredProducts.map((product: any) => (
                <div
                  key={product.id || product._id}
                  onClick={() => setSelectedProduct(product)}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-zinc-100 relative shadow-sm">
                    <div className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                      {(product.images ?? []).map((img: any, idx: number) => (
                        <div
                          key={`${product.id || product._id}-${idx}`}
                          className="h-full w-full flex-shrink-0 snap-center"
                        >
                          <img
                            src={typeof img === 'string' ? img : img.url}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 px-1">
                    <h3 className="text-[11px] font-bold uppercase text-zinc-500 line-clamp-1">{product.name}</h3>
                    <p className="mt-1 font-black text-zinc-900 text-base">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <StoreInfo
        storeName={store?.name || customization?.storeName || "Vitrine"}
        description={store?.description || customization?.storeDescription}
        phone={store?.phone}
        whatsapp={store?.whatsapp}
        instagram={store?.instagram}
        website={store?.website}
        addressLine={store?.address}
      />

      <footer className="bg-zinc-50 p-12 text-center border-t border-zinc-100 mt-8">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-300 mb-2">
            {store?.name || customization?.storeName}
        </p>
      </footer>

      {/* MODAL DE PRODUTO */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={true}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* MODAL DE CATEGORIA / COLEÇÃO - Aqui é onde o banner abre */}
      {selectedCategory && (
        <CategoryModal
          category={selectedCategory}
          products={products}
          isOpen={true}
          onClose={() => setSelectedCategory(null)}
          onProductClick={(product) => {
            setSelectedCategory(null);
            setSelectedProduct(product);
          }}
        />
      )}
    </div>
  );
}