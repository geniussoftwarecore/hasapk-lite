import { 
  type User, type InsertUser,
  type Customer, type InsertCustomer,
  type Product, type InsertProduct, type ProductWithStock,
  type Invoice, type InsertInvoice, type InvoiceWithItems,
  type InvoiceItem, type InsertInvoiceItem,
  type Payment, type InsertPayment,
  type Settings, type InsertSettings,
  users, customers, products, invoices, invoiceItems, payments, settings
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Customers
  getCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer>;
  deleteCustomer(id: string): Promise<boolean>;

  // Products
  getProducts(): Promise<ProductWithStock[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<boolean>;

  // Invoices
  getInvoices(): Promise<InvoiceWithItems[]>;
  getInvoice(id: string): Promise<InvoiceWithItems | undefined>;
  createInvoice(invoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<InvoiceWithItems>;
  updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice>;
  deleteInvoice(id: string): Promise<boolean>;

  // Invoice Items
  getInvoiceItems(invoiceId: string): Promise<InvoiceItem[]>;
  createInvoiceItem(item: InsertInvoiceItem): Promise<InvoiceItem>;
  updateInvoiceItem(id: string, item: Partial<InsertInvoiceItem>): Promise<InvoiceItem>;
  deleteInvoiceItem(id: string): Promise<boolean>;

  // Payments
  getPayments(): Promise<Payment[]>;
  getPaymentsByInvoice(invoiceId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment>;
  deletePayment(id: string): Promise<boolean>;

  // Settings
  getSettings(): Promise<Settings>;
  updateSettings(settings: Partial<InsertSettings>): Promise<Settings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private customers: Map<string, Customer>;
  private products: Map<string, Product>;
  private invoices: Map<string, Invoice>;
  private invoiceItems: Map<string, InvoiceItem>;
  private payments: Map<string, Payment>;
  private settings: Settings;
  private invoiceCounter: number = 1;

  constructor() {
    this.users = new Map();
    this.customers = new Map();
    this.products = new Map();
    this.invoices = new Map();
    this.invoiceItems = new Map();
    this.payments = new Map();
    
    // Initialize default settings
    this.settings = {
      id: "default",
      companyName: "شركة حاسبك لايت",
      companyEmail: "info@hasibak.com",
      companyPhone: "+966 11 234 5678",
      companyAddress: "الرياض، المملكة العربية السعودية",
      taxNumber: "123456789012345",
      currency: "SAR",
      taxRate: "15"
    };

    this.seedData();
  }

  private seedData() {
    // Seed customers
    const customer1 = this.createCustomerSync({
      name: "شركة التقنية المتطورة",
      email: "info@techco.com",
      phone: "+966 11 234 5678",
      address: "الرياض، حي العليا",
      taxNumber: "123456789"
    });

    const customer2 = this.createCustomerSync({
      name: "مؤسسة الرياض التجارية",
      email: "contact@riyadh.com",
      phone: "+966 11 345 6789",
      address: "الرياض، حي النخيل",
      taxNumber: "987654321"
    });

    // Seed products
    this.createProductSync({
      name: "لابتوب ديل انسبيرون",
      sku: "LP001",
      category: "إلكترونيات",
      price: "2500.00",
      stock: 15,
      minStock: 5
    });

    this.createProductSync({
      name: "هاتف آيفون 15",
      sku: "IP015",
      category: "إلكترونيات",
      price: "4200.00",
      stock: 3,
      minStock: 5
    });

    this.createProductSync({
      name: "كيبورد ميكانيكي",
      sku: "KB001",
      category: "إلكترونيات",
      price: "350.00",
      stock: 0,
      minStock: 5
    });
  }

  private createCustomerSync(customer: InsertCustomer): Customer {
    const id = randomUUID();
    const newCustomer: Customer = { ...customer, id };
    this.customers.set(id, newCustomer);
    return newCustomer;
  }

  private createProductSync(product: InsertProduct): Product {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const newCustomer: Customer = { ...customer, id };
    this.customers.set(id, newCustomer);
    return newCustomer;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer> {
    const existing = this.customers.get(id);
    if (!existing) {
      throw new Error("Customer not found");
    }
    const updated = { ...existing, ...customer };
    this.customers.set(id, updated);
    return updated;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  // Products
  async getProducts(): Promise<ProductWithStock[]> {
    return Array.from(this.products.values()).map(product => ({
      ...product,
      stockStatus: product.stock === 0 ? "out" : product.stock <= (product.minStock || 5) ? "low" : "available"
    }));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const existing = this.products.get(id);
    if (!existing) {
      throw new Error("Product not found");
    }
    const updated = { ...existing, ...product };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Invoices
  async getInvoices(): Promise<InvoiceWithItems[]> {
    return Array.from(this.invoices.values()).map(invoice => ({
      ...invoice,
      customer: this.customers.get(invoice.customerId)!,
      items: Array.from(this.invoiceItems.values())
        .filter(item => item.invoiceId === invoice.id)
        .map(item => ({
          ...item,
          product: this.products.get(item.productId)!
        })),
      payments: Array.from(this.payments.values()).filter(payment => payment.invoiceId === invoice.id)
    }));
  }

  async getInvoice(id: string): Promise<InvoiceWithItems | undefined> {
    const invoice = this.invoices.get(id);
    if (!invoice) return undefined;

    return {
      ...invoice,
      customer: this.customers.get(invoice.customerId)!,
      items: Array.from(this.invoiceItems.values())
        .filter(item => item.invoiceId === id)
        .map(item => ({
          ...item,
          product: this.products.get(item.productId)!
        })),
      payments: Array.from(this.payments.values()).filter(payment => payment.invoiceId === id)
    };
  }

  async createInvoice(invoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<InvoiceWithItems> {
    const id = randomUUID();
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(this.invoiceCounter++).padStart(4, '0')}`;
    
    const newInvoice: Invoice = { 
      ...invoice, 
      id, 
      number: invoiceNumber 
    };
    
    this.invoices.set(id, newInvoice);

    // Create invoice items
    const createdItems = items.map(item => {
      const itemId = randomUUID();
      const newItem: InvoiceItem = { ...item, id: itemId, invoiceId: id };
      this.invoiceItems.set(itemId, newItem);
      return {
        ...newItem,
        product: this.products.get(item.productId)!
      };
    });

    return {
      ...newInvoice,
      customer: this.customers.get(invoice.customerId)!,
      items: createdItems,
      payments: []
    };
  }

  async updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice> {
    const existing = this.invoices.get(id);
    if (!existing) {
      throw new Error("Invoice not found");
    }
    const updated = { ...existing, ...invoice };
    this.invoices.set(id, updated);
    return updated;
  }

  async deleteInvoice(id: string): Promise<boolean> {
    // Delete related items and payments
    Array.from(this.invoiceItems.entries())
      .filter(([_, item]) => item.invoiceId === id)
      .forEach(([itemId, _]) => this.invoiceItems.delete(itemId));
    
    Array.from(this.payments.entries())
      .filter(([_, payment]) => payment.invoiceId === id)
      .forEach(([paymentId, _]) => this.payments.delete(paymentId));

    return this.invoices.delete(id);
  }

  // Invoice Items
  async getInvoiceItems(invoiceId: string): Promise<InvoiceItem[]> {
    return Array.from(this.invoiceItems.values()).filter(item => item.invoiceId === invoiceId);
  }

  async createInvoiceItem(item: InsertInvoiceItem): Promise<InvoiceItem> {
    const id = randomUUID();
    const newItem: InvoiceItem = { ...item, id };
    this.invoiceItems.set(id, newItem);
    return newItem;
  }

  async updateInvoiceItem(id: string, item: Partial<InsertInvoiceItem>): Promise<InvoiceItem> {
    const existing = this.invoiceItems.get(id);
    if (!existing) {
      throw new Error("Invoice item not found");
    }
    const updated = { ...existing, ...item };
    this.invoiceItems.set(id, updated);
    return updated;
  }

  async deleteInvoiceItem(id: string): Promise<boolean> {
    return this.invoiceItems.delete(id);
  }

  // Payments
  async getPayments(): Promise<Payment[]> {
    return Array.from(this.payments.values());
  }

  async getPaymentsByInvoice(invoiceId: string): Promise<Payment[]> {
    return Array.from(this.payments.values()).filter(payment => payment.invoiceId === invoiceId);
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const id = randomUUID();
    const newPayment: Payment = { ...payment, id };
    this.payments.set(id, newPayment);
    return newPayment;
  }

  async updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment> {
    const existing = this.payments.get(id);
    if (!existing) {
      throw new Error("Payment not found");
    }
    const updated = { ...existing, ...payment };
    this.payments.set(id, updated);
    return updated;
  }

  async deletePayment(id: string): Promise<boolean> {
    return this.payments.delete(id);
  }

  // Settings
  async getSettings(): Promise<Settings> {
    return this.settings;
  }

  async updateSettings(settings: Partial<InsertSettings>): Promise<Settings> {
    this.settings = { ...this.settings, ...settings };
    return this.settings;
  }
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return await db.select().from(customers);
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer || undefined;
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [created] = await db
      .insert(customers)
      .values(customer)
      .returning();
    return created;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer> {
    const [updated] = await db
      .update(customers)
      .set(customer)
      .where(eq(customers.id, id))
      .returning();
    return updated;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    const result = await db.delete(customers).where(eq(customers.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Products
  async getProducts(): Promise<ProductWithStock[]> {
    const allProducts = await db.select().from(products);
    return allProducts.map(product => ({
      ...product,
      stockStatus: product.stock <= 0 ? "out" as const : 
                  product.stock <= (product.minStock || 5) ? "low" as const : 
                  "available" as const
    }));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db
      .insert(products)
      .values(product)
      .returning();
    return created;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const [updated] = await db
      .update(products)
      .set(product)
      .where(eq(products.id, id))
      .returning();
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Invoices
  async getInvoices(): Promise<InvoiceWithItems[]> {
    const invoicesWithRelations = await db.query.invoices.findMany({
      with: {
        customer: true,
        items: {
          with: {
            product: true
          }
        },
        payments: true
      }
    });
    return invoicesWithRelations;
  }

  async getInvoice(id: string): Promise<InvoiceWithItems | undefined> {
    const invoice = await db.query.invoices.findFirst({
      where: eq(invoices.id, id),
      with: {
        customer: true,
        items: {
          with: {
            product: true
          }
        },
        payments: true
      }
    });
    return invoice || undefined;
  }

  async createInvoice(invoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<InvoiceWithItems> {
    return await db.transaction(async (tx) => {
      const [createdInvoice] = await tx
        .insert(invoices)
        .values(invoice)
        .returning();

      const createdItems = await tx
        .insert(invoiceItems)
        .values(items.map(item => ({ ...item, invoiceId: createdInvoice.id })))
        .returning();

      const invoiceWithRelations = await tx.query.invoices.findFirst({
        where: eq(invoices.id, createdInvoice.id),
        with: {
          customer: true,
          items: {
            with: {
              product: true
            }
          },
          payments: true
        }
      });

      return invoiceWithRelations!;
    });
  }

  async updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice> {
    const [updated] = await db
      .update(invoices)
      .set(invoice)
      .where(eq(invoices.id, id))
      .returning();
    return updated;
  }

  async deleteInvoice(id: string): Promise<boolean> {
    const result = await db.delete(invoices).where(eq(invoices.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Invoice Items
  async getInvoiceItems(invoiceId: string): Promise<InvoiceItem[]> {
    return await db.select().from(invoiceItems).where(eq(invoiceItems.invoiceId, invoiceId));
  }

  async createInvoiceItem(item: InsertInvoiceItem): Promise<InvoiceItem> {
    const [created] = await db
      .insert(invoiceItems)
      .values(item)
      .returning();
    return created;
  }

  async updateInvoiceItem(id: string, item: Partial<InsertInvoiceItem>): Promise<InvoiceItem> {
    const [updated] = await db
      .update(invoiceItems)
      .set(item)
      .where(eq(invoiceItems.id, id))
      .returning();
    return updated;
  }

  async deleteInvoiceItem(id: string): Promise<boolean> {
    const result = await db.delete(invoiceItems).where(eq(invoiceItems.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Payments
  async getPayments(): Promise<Payment[]> {
    return await db.select().from(payments);
  }

  async getPaymentsByInvoice(invoiceId: string): Promise<Payment[]> {
    return await db.select().from(payments).where(eq(payments.invoiceId, invoiceId));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [created] = await db
      .insert(payments)
      .values(payment)
      .returning();
    return created;
  }

  async updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment> {
    const [updated] = await db
      .update(payments)
      .set(payment)
      .where(eq(payments.id, id))
      .returning();
    return updated;
  }

  async deletePayment(id: string): Promise<boolean> {
    const result = await db.delete(payments).where(eq(payments.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Settings
  async getSettings(): Promise<Settings> {
    const [setting] = await db.select().from(settings).where(eq(settings.id, "default"));
    
    if (!setting) {
      // Create default settings if they don't exist
      const defaultSettings: InsertSettings = {
        companyName: "شركتي",
        companyEmail: "",
        companyPhone: "",
        companyAddress: "",
        taxNumber: "",
        currency: "SAR",
        taxRate: "15"
      };
      
      const [created] = await db
        .insert(settings)
        .values({ id: "default", ...defaultSettings })
        .returning();
      return created;
    }
    
    return setting;
  }

  async updateSettings(settingsData: Partial<InsertSettings>): Promise<Settings> {
    const [updated] = await db
      .update(settings)
      .set(settingsData)
      .where(eq(settings.id, "default"))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
