// ==============================================================================
// Clothing Store Management - Supabase Configuration & Data Store
// Course: CSE326 Internet Programming Project
// Student: slayrski (First Year B.Tech CSE)
// ==============================================================================

// Supabase Project Credentials
// If you create a Supabase project, replace the URL and Anon Key below.
// If left blank or disconnected, the application automatically uses LocalStorage
// so it always works smoothly without any errors!
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

// Initialize Supabase client if library is loaded and credentials are provided
let supabaseClient = null;
if (typeof supabase !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY) {
  try {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log("Connected to Supabase cloud database.");
  } catch (err) {
    console.warn("Could not initialize Supabase, using local storage fallback:", err);
  }
}

// ------------------------------------------------------------------------------
// Sample Seed Data for Clothing Store
// ------------------------------------------------------------------------------
const DEFAULT_INVENTORY = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    category: "Outerwear",
    size: "L",
    originalPrice: 2499,
    salePrice: 1999,
    stock: 14,
    minThreshold: 5,
    supplier: "DenimCraft India",
    dateAdded: "2026-09-15",
    description: "100% durable cotton denim with metal buttons and classic chest pockets."
  },
  {
    id: 2,
    name: "Slim Fit Oxford Shirt",
    category: "Men",
    size: "M",
    originalPrice: 1599,
    salePrice: 1199,
    stock: 22,
    minThreshold: 5,
    supplier: "Bombay Apparel Ltd.",
    dateAdded: "2026-09-20",
    description: "Breathable pure cotton formal/casual shirt with button-down collar."
  },
  {
    id: 3,
    name: "Floral Summer Dress",
    category: "Women",
    size: "S",
    originalPrice: 1899,
    salePrice: 1499,
    stock: 4,
    minThreshold: 6,
    supplier: "Vogue Fabricators",
    dateAdded: "2026-10-01",
    description: "Soft rayon fabric with a flattering A-line silhouette and floral prints."
  },
  {
    id: 4,
    name: "Oversized Cotton Hoodie",
    category: "Unisex",
    size: "XL",
    originalPrice: 1999,
    salePrice: 1699,
    stock: 8,
    minThreshold: 5,
    supplier: "Knitwear Hub Tirupur",
    dateAdded: "2026-10-05",
    description: "Heavyweight 320 GSM fleece lined hoodie with kangaroo pouch pocket."
  },
  {
    id: 5,
    name: "Chino Casual Trousers",
    category: "Men",
    size: "32",
    originalPrice: 1799,
    salePrice: 1399,
    stock: 3,
    minThreshold: 5,
    supplier: "Bombay Apparel Ltd.",
    dateAdded: "2026-10-10",
    description: "Stretchable cotton twill chinos suitable for everyday office and casual wear."
  },
  {
    id: 6,
    name: "Kids Printed Cotton T-Shirt",
    category: "Kids",
    size: "M",
    originalPrice: 699,
    salePrice: 499,
    stock: 0,
    minThreshold: 5,
    supplier: "Knitwear Hub Tirupur",
    dateAdded: "2026-10-12",
    description: "Skin-friendly bio-washed organic cotton t-shirt with animal graphics."
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-1001",
    customerName: "Rahul Sharma",
    customerPhone: "9876543210",
    itemId: 2,
    itemName: "Slim Fit Oxford Shirt",
    quantity: 2,
    totalPrice: 2398,
    date: "2026-10-18",
    status: "Completed",
    paymentMode: "UPI"
  },
  {
    id: "ORD-1002",
    customerName: "Pooja Verma",
    customerPhone: "9823456789",
    itemId: 3,
    itemName: "Floral Summer Dress",
    quantity: 1,
    totalPrice: 1499,
    date: "2026-10-19",
    status: "Packed",
    paymentMode: "Card"
  },
  {
    id: "ORD-1003",
    customerName: "Aman Preet Singh",
    customerPhone: "9123456780",
    itemId: 1,
    itemName: "Classic Denim Jacket",
    quantity: 1,
    totalPrice: 1999,
    date: "2026-10-20",
    status: "Pending",
    paymentMode: "Cash"
  }
];

const DEFAULT_SUPPLIERS = [
  {
    id: 1,
    name: "Bombay Apparel Ltd.",
    contactPerson: "Mr. Rajesh Mehta",
    phone: "+91 98200 11223",
    email: "rajesh@bombayapparel.com",
    city: "Mumbai, Maharashtra",
    category: "Men's Formal & Shirts"
  },
  {
    id: 2,
    name: "DenimCraft India",
    contactPerson: "Vikram Khurana",
    phone: "+91 98111 44556",
    email: "orders@denimcraft.in",
    city: "Ahmedabad, Gujarat",
    category: "Jeans, Jackets & Denim"
  },
  {
    id: 3,
    name: "Vogue Fabricators",
    contactPerson: "Priya Sundaram",
    phone: "+91 98450 77889",
    email: "priya@voguefabrics.com",
    city: "Bengaluru, Karnataka",
    category: "Women's Ethnic & Western"
  },
  {
    id: 4,
    name: "Knitwear Hub Tirupur",
    contactPerson: "K. Senthil Kumar",
    phone: "+91 94430 33221",
    email: "sales@tirupurknit.com",
    city: "Tirupur, Tamil Nadu",
    category: "T-Shirts, Hoodies & Kids Wear"
  }
];

// ------------------------------------------------------------------------------
// Storage Helper Functions
// ------------------------------------------------------------------------------
const DB = {
  // Inventory
  getInventory: function () {
    const data = localStorage.getItem("cloth_store_inventory");
    if (!data) {
      localStorage.setItem("cloth_store_inventory", JSON.stringify(DEFAULT_INVENTORY));
      return DEFAULT_INVENTORY;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return DEFAULT_INVENTORY;
    }
  },

  saveInventory: function (items) {
    localStorage.setItem("cloth_store_inventory", JSON.stringify(items));
  },

  addItem: function (item) {
    const items = this.getInventory();
    item.id = Date.now();
    items.unshift(item);
    this.saveInventory(items);
    return item;
  },

  updateItem: function (updatedItem) {
    const items = this.getInventory();
    const index = items.findIndex(i => Number(i.id) === Number(updatedItem.id));
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem };
      this.saveInventory(items);
      return true;
    }
    return false;
  },

  deleteItem: function (id) {
    const items = this.getInventory();
    const filtered = items.filter(i => Number(i.id) !== Number(id));
    this.saveInventory(filtered);
    return true;
  },

  getItemById: function (id) {
    const items = this.getInventory();
    return items.find(i => Number(i.id) === Number(id));
  },

  // Orders
  getOrders: function () {
    const data = localStorage.getItem("cloth_store_orders");
    if (!data) {
      localStorage.setItem("cloth_store_orders", JSON.stringify(DEFAULT_ORDERS));
      return DEFAULT_ORDERS;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return DEFAULT_ORDERS;
    }
  },

  saveOrders: function (orders) {
    localStorage.setItem("cloth_store_orders", JSON.stringify(orders));
  },

  addOrder: function (order) {
    const orders = this.getOrders();
    order.id = "ORD-" + Math.floor(1000 + Math.random() * 9000);
    order.date = new Date().toISOString().split("T")[0];
    orders.unshift(order);
    this.saveOrders(orders);

    // Automatically deduct stock from inventory
    const inventory = this.getInventory();
    const item = inventory.find(i => Number(i.id) === Number(order.itemId));
    if (item && item.stock >= order.quantity) {
      item.stock -= Number(order.quantity);
      this.saveInventory(inventory);
    }

    return order;
  },

  updateOrderStatus: function (orderId, newStatus) {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      this.saveOrders(orders);
      return true;
    }
    return false;
  },

  // Suppliers
  getSuppliers: function () {
    const data = localStorage.getItem("cloth_store_suppliers");
    if (!data) {
      localStorage.setItem("cloth_store_suppliers", JSON.stringify(DEFAULT_SUPPLIERS));
      return DEFAULT_SUPPLIERS;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return DEFAULT_SUPPLIERS;
    }
  },

  saveSuppliers: function (suppliers) {
    localStorage.setItem("cloth_store_suppliers", JSON.stringify(suppliers));
  },

  addSupplier: function (supplier) {
    const suppliers = this.getSuppliers();
    supplier.id = Date.now();
    suppliers.push(supplier);
    this.saveSuppliers(suppliers);
    return supplier;
  },

  deleteSupplier: function (id) {
    const suppliers = this.getSuppliers();
    const filtered = suppliers.filter(s => Number(s.id) !== Number(id));
    this.saveSuppliers(filtered);
    return true;
  }
};
