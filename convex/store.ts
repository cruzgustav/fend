import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getCustomization = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({
      _id: v.id("customization"),
      _creationTime: v.number(),
      primaryColor: v.string(),
      backgroundColor: v.string(),
      textColor: v.string(),
      storeName: v.string(),
      ownerName: v.string(),
      logoUrl: v.string(),
    })
  ),
  handler: async (ctx) => {
    return await ctx.db.query("customization").first();
  },
});

export const listProducts = query({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("products"),
      _creationTime: v.number(),
      name: v.string(),
      description: v.string(),
      price: v.number(),
      images: v.array(v.string()),
      isFeatured: v.boolean(),
      variants: v.array(
        v.object({
          name: v.string(),
          options: v.array(v.string()),
        })
      ),
      category: v.optional(v.string()),
    })
  ),
  handler: async (ctx) => {
    const products = await ctx.db.query("products").collect();
    return products;
  },
});

export const seed = mutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const existing = await ctx.db.query("customization").first();
    const customizationData = {
        primaryColor: "#000000",
        backgroundColor: "#ffffff",
        textColor: "#000000",
        storeName: "Modern Store",
        ownerName: "Carlos Eduardo",
        logoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    };

    if (!existing) {
      await ctx.db.insert("customization", customizationData);
    } else {
      await ctx.db.patch(existing._id, customizationData);
    }

    const products = await ctx.db.query("products").collect();
    if (products.length === 0) {
      await ctx.db.insert("products", {
        name: "Premium T-Shirt",
        description: "High quality cotton t-shirt with a modern fit.",
        price: 4990, // R$ 49,90
        images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"],
        isFeatured: true,
        variants: [
          { name: "Color", options: ["Black", "White", "Navy"] },
          { name: "Size", options: ["S", "M", "L", "XL"] },
        ],
        category: "Roupas",
      });
      await ctx.db.insert("products", {
        name: "Wireless Headphones",
        description: "Noise cancelling wireless headphones with 30h battery life.",
        price: 129900, // R$ 1.299,00
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"],
        isFeatured: true,
        variants: [
          { name: "Color", options: ["Black", "Silver"] },
        ],
        category: "Eletrônicos",
      });
      await ctx.db.insert("products", {
        name: "Mechanical Keyboard",
        description: "RGB Mechanical Keyboard with tactile switches.",
        price: 89900, // R$ 899,00
        images: ["https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800"],
        isFeatured: false,
        variants: [
          { name: "Switch", options: ["Blue", "Red", "Brown"] },
        ],
        category: "Eletrônicos",
      });

      // Novos Produtos para "Roupas"
      await ctx.db.insert("products", {
        name: "Vestido Midi Floral",
        description: "Vestido leve e elegante para ocasiões especiais de verão.",
        price: 24990, // R$ 249,90
        images: ["https://images.unsplash.com/photo-1572804013307-a9a111dc821d?auto=format&fit=crop&q=80&w=800"],
        isFeatured: false,
        variants: [{ name: "Tamanho", options: ["P", "M", "G"] }],
        category: "Roupas",
      });

      await ctx.db.insert("products", {
        name: "Calça Jeans Slim",
        description: "Jeans com corte moderno e lavagem premium.",
        price: 18900, // R$ 189,00
        images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800"],
        isFeatured: false,
        variants: [{ name: "Tamanho", options: ["38", "40", "42", "44"] }],
        category: "Roupas",
      });

      // Novos Produtos para "Eletrônicos"
      await ctx.db.insert("products", {
        name: "Smartwatch Series X",
        description: "Monitoramento de saúde e notificações em tempo real.",
        price: 159900, // R$ 1.599,00
        images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"],
        isFeatured: false,
        variants: [{ name: "Pulseira", options: ["Borracha", "Metal", "Couro"] }],
        category: "Eletrônicos",
      });

      await ctx.db.insert("products", {
        name: "Caixa de Som Bluetooth",
        description: "Som cristalino e à prova d'água para qualquer aventura.",
        price: 45900, // R$ 459,00
        images: ["https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&q=80&w=800"],
        isFeatured: false,
        variants: [{ name: "Cor", options: ["Preto", "Azul", "Vermelho"] }],
        category: "Eletrônicos",
      });
    }
    return null;
  },
});
