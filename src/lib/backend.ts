export const API_BASE_URL =
  (import.meta as any).env?.VITE_API_URL ?? "http://localhost:3001";

export const STORE_ID = (import.meta as any).env?.VITE_STORE_ID;

// Tipos base vindos da API
type ApiCollection = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description?: string | null;
  isActive: boolean;
  products?: ApiProduct[];
};

type ApiProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  comparePrice?: number | null;
  isFeatured: boolean;
  isNew?: boolean | null;
  createdAt?: string;
  category?: {
    id: string;
    name: string;
  } | null;
  collections?: ApiCollection[]; 
  images?: Array<{
    url: string;
    alt?: string | null;
    isPrimary?: boolean | null;
    sortOrder?: number | null;
  }> | null;
};

type ApiStore = {
  id: string;
  name: string;
  logo: string | null;
  description?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  tiktok?: string | null;
  website?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zipCode?: string | null;
  country?: string | null;
  user?: {
    name: string | null;
    avatar?: string | null;
  } | null;
  products?: ApiProduct[];
  collections?: ApiCollection[];
  customization?: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
  };
};

// Tipos formatados para o Frontend
export type FrontendCustomization = {
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  storeName: string;
  storeDescription?: string | null;
  ownerName?: string | null;
  ownerAvatarUrl?: string | null;
  logoUrl?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  tiktok?: string | null;
  website?: string | null;
  addressLine?: string | null;
  collections: ApiCollection[];
};

export type FrontendProduct = {
  _id: string;
  name: string;
  description: string;
  price: number;
  comparePrice?: number | null;
  images: string[];
  isFeatured: boolean;
  isNew?: boolean | null;
  createdAt?: string;
  variants: Array<{
    name: string;
    options: string[];
  }>;
  category?: string;
  collections: any[]; 
};

// Função auxiliar de GET
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Erro ao buscar ${path}: ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// 1. Busca Customização e Coleções Gerais da Loja
export async function fetchStoreCustomization(): Promise<FrontendCustomization> {
  if (!STORE_ID) {
    throw new Error("VITE_STORE_ID não configurado");
  }

  const data = await get<{ store: ApiStore }>(`/api/stores/${STORE_ID}`);
  const store = data.store;

  return {
    primaryColor: store.customization?.primaryColor ?? "#000000",
    backgroundColor: store.customization?.backgroundColor ?? "#ffffff",
    textColor: store.customization?.textColor ?? "#000000",
    storeName: store.name,
    storeDescription: store.description ?? null,
    ownerName: store.user?.name ?? null,
    ownerAvatarUrl: store.user?.avatar ?? null,
    logoUrl: store.logo ?? null,
    phone: store.phone ?? null,
    whatsapp: store.whatsapp ?? null,
    instagram: store.instagram ?? null,
    facebook: store.facebook ?? null,
    twitter: store.twitter ?? null,
    tiktok: store.tiktok ?? null,
    website: store.website ?? null,
    collections: store.collections ?? [],
    addressLine:
      store.address && store.city
        ? `${store.address}, ${store.city}${
            store.state ? ` - ${store.state}` : ""
          }`
        : store.address ?? null,
  };
}

// 2. Busca Produtos e garante que cada um carregue suas Coleções
export async function fetchStoreProducts(): Promise<FrontendProduct[]> {
  if (!STORE_ID) {
    throw new Error("VITE_STORE_ID não configurado");
  }

  const data = await get<{ store: ApiStore & { products: ApiProduct[] } }>(
    `/api/stores/${STORE_ID}`
  );

  const products = data.store.products ?? [];

  return products.map((p) => ({
    _id: p.id,
    name: p.name,
    description: p.description ?? "",
    price: p.price,
    comparePrice: p.comparePrice ?? null,
    images: (p.images ?? []).map((img) => img.url),
    isFeatured: p.isFeatured,
    isNew: p.isNew ?? null,
    createdAt: p.createdAt,
    variants: [],
    category: p.category?.name ?? undefined,
    collections: p.collections ?? [], // <--- MAPEAMENTO CRUCIAL PARA O MODAL
  }));
}