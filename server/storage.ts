import { db } from "./db";
import {
  products, services, orders, callbackRequests,
  type Product, type Service, type Order, type CallbackRequest,
  type InsertOrder, type InsertCallback
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  
  // Services
  getServices(): Promise<Service[]>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  
  // Callbacks
  createCallbackRequest(request: InsertCallback): Promise<CallbackRequest>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(category?: string): Promise<Product[]> {
    if (category) {
      return await db.select().from(products).where(eq(products.category, category));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async createCallbackRequest(request: InsertCallback): Promise<CallbackRequest> {
    const [newCallback] = await db.insert(callbackRequests).values(request).returning();
    return newCallback;
  }
}

export const storage = new DatabaseStorage();
