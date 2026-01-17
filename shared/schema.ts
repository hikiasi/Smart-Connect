
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === PRODUCTS ===
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // stored in cents/smallest unit
  category: text("category").notNull(), // 'camera', 'intercom', 'access_control', 'accessory'
  imageUrl: text("image_url").notNull(),
  features: jsonb("features").$type<string[]>().default([]),
  inStock: boolean("in_stock").default(true),
});

// === SERVICES ===
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  priceRange: text("price_range").notNull(),
  icon: text("icon").notNull(), // Lucide icon name
});

// === ORDERS ===
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  items: jsonb("items").notNull(), // Snapshot of items ordered: { productId, name, quantity, price }[]
  totalAmount: integer("total_amount").notNull(),
  status: text("status").default("pending"), // pending, confirmed, completed
  createdAt: timestamp("created_at").defaultNow(),
});

// === CALLBACK REQUESTS ===
export const callbackRequests = pgTable("callback_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  message: text("message"),
  status: text("status").default("new"), // new, contacted
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export const insertServiceSchema = createInsertSchema(services).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, status: true, createdAt: true });
export const insertCallbackSchema = createInsertSchema(callbackRequests).omit({ id: true, status: true, createdAt: true });

// === TYPES ===
export type Product = typeof products.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type CallbackRequest = typeof callbackRequests.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertCallback = z.infer<typeof insertCallbackSchema>;

// Cart Item Type (Frontend use mainly, but good to have shared ref)
export type CartItem = {
  productId: number;
  quantity: number;
};
