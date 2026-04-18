import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  customization: defineTable({
    primaryColor: v.string(),
    backgroundColor: v.string(),
    textColor: v.string(),
    storeName: v.string(),
    ownerName: v.string(),
    logoUrl: v.string(),
  }),
  products: defineTable({
    name: v.string(),
    description: v.string(),
    price: v.number(), // in cents
    images: v.array(v.string()),
    isFeatured: v.boolean(),
    variants: v.array(
      v.object({
        name: v.string(),
        options: v.array(v.string()),
      })
    ),
    category: v.optional(v.string()),
  }),
});
