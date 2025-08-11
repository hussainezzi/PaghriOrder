import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all orders (admin)
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Get order by ID or phone
  app.get("/api/orders/search", async (req, res) => {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({ message: "Query parameter is required" });
      }

      let orders;
      
      // Check if it's an order ID (starts with TP)
      if (typeof query === "string" && query.startsWith("TP")) {
        const order = await storage.getOrder(query);
        if (order) {
          const customer = order.customerId ? await storage.getCustomer(order.customerId) : undefined;
          orders = customer ? [{ ...order, customer }] : [];
        } else {
          orders = [];
        }
      } else {
        // Search by phone number
        orders = await storage.getOrdersByPhone(query as string);
      }

      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to search orders" });
    }
  });

  // Create new order
  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(validatedData);
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
    }
  });

  // Update order status
  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }

      const order = await storage.updateOrderStatus(id, status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order status" });
    }
  });

  // Get specifications
  app.get("/api/specifications", async (req, res) => {
    try {
      const specifications = await storage.getSpecifications();
      res.json(specifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch specifications" });
    }
  });

  // Create specification
  app.post("/api/specifications", async (req, res) => {
    try {
      const specification = await storage.createSpecification(req.body);
      res.status(201).json(specification);
    } catch (error) {
      res.status(500).json({ message: "Failed to create specification" });
    }
  });

  // Get dashboard stats
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getOrderStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
