import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // === Products ===
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const products = await storage.getProducts(category);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // === Services ===
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  // === Orders ===
  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Callbacks ===
  app.post(api.callbacks.create.path, async (req, res) => {
    try {
      const input = api.callbacks.create.input.parse(req.body);
      const request = await storage.createCallbackRequest(input);
      res.status(201).json(request);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  await seedDatabase();

  return httpServer;
}

// Seed function to populate DB with initial data
export async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    // Seed Products
    const products = [
      {
        name: "IP Камера видеонаблюдения Pro",
        description: "4K разрешение, ночное видение, датчик движения.",
        price: 8500, // 8500 RUB
        category: "camera",
        imageUrl: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=800&auto=format&fit=crop&q=60",
        features: ["4K Video", "Night Vision", "WiFi"],
        inStock: true
      },
      {
        name: "Умный видеодомофон",
        description: "Подключение к смартфону, двусторонняя связь.",
        price: 12000,
        category: "intercom",
        imageUrl: "https://images.unsplash.com/photo-1558002038-109155714d9d?w=800&auto=format&fit=crop&q=60",
        features: ["App Control", "HD Video", "2-Way Audio"],
        inStock: true
      },
      {
        name: "Комплект СКУД для офиса",
        description: "Электромагнитный замок, считыватель карт, контроллер.",
        price: 15500,
        category: "access_control",
        imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop&q=60",
        features: ["Secure Access", "Keycards", "Easy Install"],
        inStock: true
      },
       {
        name: "Купольная Камера 360",
        description: "Панорамный обзор, защита от вандалов.",
        price: 6500,
        category: "camera",
        imageUrl: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&auto=format&fit=crop&q=60",
        features: ["360 View", "Vandal Proof"],
        inStock: true
      },
    ];

    // Using raw DB insert because storage interface only exposes read for products/services (simplified for this specific storage impl, but we can access db directly here or add admin methods)
    // For simplicity in this 'lite' build, I will just add methods to storage or insert directly via db in seed.
    // Let's use db directly for seeding to keep storage clean for public API.
    const { products: productsTable, services: servicesTable } = await import("@shared/schema");
    
    // @ts-ignore
    await import("./db").then(async ({ db }) => {
       await db.insert(productsTable).values(products);
       
       const services = [
         {
           title: "Установка Видеонаблюдения",
           description: "Монтаж камер, настройка регистратора, удаленный доступ.",
           priceRange: "от 5000 ₽",
           icon: "Camera"
         },
         {
           title: "Монтаж Домофонии",
           description: "Установка вызывных панелей, мониторов, электрозамков.",
           priceRange: "от 3500 ₽",
           icon: "Video" // Lucide icon mapping
         },
         {
           title: "Обслуживание Систем",
           description: "Регулярная проверка, чистка, обновление ПО.",
           priceRange: "от 2000 ₽/мес",
           icon: "Wrench"
         }
       ];
       await db.insert(servicesTable).values(services);
    });
  }
}
