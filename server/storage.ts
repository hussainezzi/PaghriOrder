import { type Customer, type InsertCustomer, type Order, type InsertOrder, type Specification, type InsertSpecification, type OrderWithCustomer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Customer operations
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByPhone(phone: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;

  // Order operations
  getOrder(id: string): Promise<Order | undefined>;
  getOrders(): Promise<OrderWithCustomer[]>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  getOrdersByPhone(phone: string): Promise<OrderWithCustomer[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // Specification operations
  getSpecifications(): Promise<Specification[]>;
  createSpecification(spec: InsertSpecification): Promise<Specification>;
  
  // Dashboard stats
  getOrderStats(): Promise<{
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    revenue: number;
  }>;
}

export class MemStorage implements IStorage {
  private customers: Map<string, Customer>;
  private orders: Map<string, Order>;
  private specifications: Map<string, Specification>;

  constructor() {
    this.customers = new Map();
    this.orders = new Map();
    this.specifications = new Map();
    
    // Initialize with some default specifications
    this.initializeDefaultSpecs();
  }

  private initializeDefaultSpecs() {
    const defaultSpecs: Specification[] = [
      {
        id: randomUUID(),
        name: "Premium Cotton",
        fabric: "cotton",
        price: 2500,
        imageUrl: null,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Pure Silk",
        fabric: "silk",
        price: 4500,
        imageUrl: null,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Silk Brocade",
        fabric: "brocade",
        price: 6500,
        imageUrl: null,
        createdAt: new Date(),
      },
    ];

    defaultSpecs.forEach(spec => {
      this.specifications.set(spec.id, spec);
    });
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async getCustomerByPhone(phone: string): Promise<Customer | undefined> {
    return Array.from(this.customers.values()).find(
      (customer) => customer.phone === phone,
    );
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { ...insertCustomer, id };
    this.customers.set(id, customer);
    return customer;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrders(): Promise<OrderWithCustomer[]> {
    const orders = Array.from(this.orders.values());
    const ordersWithCustomers: OrderWithCustomer[] = [];
    
    for (const order of orders) {
      const customer = order.customerId ? await this.getCustomer(order.customerId) : undefined;
      if (customer) {
        ordersWithCustomers.push({ ...order, customer });
      }
    }
    
    return ordersWithCustomers.sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerId === customerId,
    );
  }

  async getOrdersByPhone(phone: string): Promise<OrderWithCustomer[]> {
    const customer = await this.getCustomerByPhone(phone);
    if (!customer) return [];
    
    const orders = await this.getOrdersByCustomer(customer.id);
    return orders.map(order => ({ ...order, customer }));
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const orderId = `TP${Math.random().toString().substr(2, 6)}`;
    
    // Create or get customer
    let customer = await this.getCustomerByPhone(insertOrder.customerPhone);
    if (!customer) {
      customer = await this.createCustomer({
        name: insertOrder.customerName,
        phone: insertOrder.customerPhone,
        address: insertOrder.customerAddress,
      });
    }

    const order: Order = {
      id: orderId,
      customerId: customer.id,
      color: insertOrder.color,
      size: insertOrder.size,
      fabric: insertOrder.fabric,
      specialInstructions: insertOrder.specialInstructions || null,
      totalPrice: insertOrder.totalPrice,
      advancePayment: insertOrder.advancePayment,
      paymentMethod: insertOrder.paymentMethod,
      status: "making",
      createdAt: new Date(),
      estimatedDelivery: "7-10 business days",
    };

    this.orders.set(orderId, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      order.status = status;
      this.orders.set(id, order);
    }
    return order;
  }

  async getSpecifications(): Promise<Specification[]> {
    return Array.from(this.specifications.values());
  }

  async createSpecification(insertSpec: InsertSpecification): Promise<Specification> {
    const id = randomUUID();
    const specification: Specification = {
      ...insertSpec,
      id,
      imageUrl: insertSpec.imageUrl || null,
      createdAt: new Date(),
    };
    this.specifications.set(id, specification);
    return specification;
  }

  async getOrderStats(): Promise<{
    totalOrders: number;
    makingOrders: number;
    dryingOrders: number;
    shippedOrders: number;
    receivedOrders: number;
    revenue: number;
  }> {
    const orders = Array.from(this.orders.values());
    const totalOrders = orders.length;
    const makingOrders = orders.filter(o => o.status === "making").length;
    const dryingOrders = orders.filter(o => o.status === "drying").length;
    const shippedOrders = orders.filter(o => o.status === "shipped").length;
    const receivedOrders = orders.filter(o => o.status === "received").length;
    const revenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    return {
      totalOrders,
      makingOrders,
      dryingOrders,
      shippedOrders,
      receivedOrders,
      revenue,
    };
  }
}

export const storage = new MemStorage();
