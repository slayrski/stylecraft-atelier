// ==============================================================================
// StyleCraft Atelier - Management & Data Layer
// Course: CSE326 Internet Programming
// Student: slayrski (B.Tech CSE First Year)
// ==============================================================================

// Sample Seed Products with Clothing Colors, Sizes, and Visual Thumbnails
const INITIAL_PRODUCTS = [
  {
    id: 101,
    name: "Milano Wool Blend Overcoat",
    category: "Outerwear",
    sizes: ["M", "L", "XL"],
    colorName: "Camel",
    colorHex: "#c19a6b",
    originalPrice: 7999,
    salePrice: 6499,
    stock: 8,
    minThreshold: 5,
    supplier: "Bombay Apparel Ltd.",
    dateAdded: "2026-09-10",
    description: "Tailored double-breasted silhouette made from premium Italian wool blend fabric.",
    thumbnail: "coat"
  },
  {
    id: 102,
    name: "Classic Oxford Cotton Shirt",
    category: "Shirts",
    sizes: ["S", "M", "L", "XL"],
    colorName: "French Blue",
    colorHex: "#3b5998",
    originalPrice: 2499,
    salePrice: 1899,
    stock: 24,
    minThreshold: 6,
    supplier: "Bombay Apparel Ltd.",
    dateAdded: "2026-09-18",
    description: "Breathable two-ply Egyptian cotton weave with pearlized buttons and point collar.",
    thumbnail: "shirt"
  },
  {
    id: 103,
    name: "Raw Indigo Selvedge Denim",
    category: "Denim",
    sizes: ["30", "32", "34"],
    colorName: "Deep Indigo",
    colorHex: "#1f2937",
    originalPrice: 4299,
    salePrice: 3499,
    stock: 15,
    minThreshold: 5,
    supplier: "DenimCraft India",
    dateAdded: "2026-09-25",
    description: "13.5 oz Japanese shuttle-loom selvedge denim with copper hardware.",
    thumbnail: "jeans"
  },
  {
    id: 104,
    name: "Silk Charmeuse Evening Dress",
    category: "Dresses",
    sizes: ["XS", "S", "M"],
    colorName: "Burgundy Wine",
    colorHex: "#722f37",
    originalPrice: 5999,
    salePrice: 4799,
    stock: 3,
    minThreshold: 5,
    supplier: "Vogue Fabricators",
    dateAdded: "2026-10-02",
    description: "Bias-cut mulberry silk with subtle cowl drape and adjustable crossback straps.",
    thumbnail: "dress"
  },
  {
    id: 105,
    name: "Merino Knit Crewneck Sweater",
    category: "Knitwear",
    sizes: ["M", "L", "XL"],
    colorName: "Heather Charcoal",
    colorHex: "#4a4e51",
    originalPrice: 3699,
    salePrice: 2899,
    stock: 4,
    minThreshold: 5,
    supplier: "Knitwear Hub Tirupur",
    dateAdded: "2026-10-08",
    description: "Ultra-fine 100% Merino wool knitted sweater with ribbed cuffs and hem.",
    thumbnail: "sweater"
  },
  {
    id: 106,
    name: "Pleated Linen Summer Trousers",
    category: "Trousers",
    sizes: ["30", "32", "34", "36"],
    colorName: "Warm Ivory",
    colorHex: "#e8dec8",
    originalPrice: 3199,
    salePrice: 2499,
    stock: 0,
    minThreshold: 5,
    supplier: "Vogue Fabricators",
    dateAdded: "2026-10-14",
    description: "Relaxed tailored cut linen trousers crafted for warm weather comfort.",
    thumbnail: "trousers"
  }
];

// Seed Customer Directory with Purchase History
const INITIAL_CUSTOMERS = [
  {
    id: 1,
    name: "Aarav Mehra",
    phone: "9876543210",
    email: "aarav.mehra@example.com",
    city: "New Delhi",
    registeredDate: "2026-08-12",
    totalSpent: 8398,
    ordersCount: 2
  },
  {
    id: 2,
    name: "Pooja Singhania",
    phone: "9823456789",
    email: "pooja.singh@example.com",
    city: "Mumbai",
    registeredDate: "2026-09-01",
    totalSpent: 4799,
    ordersCount: 1
  },
  {
    id: 3,
    name: "Kabir Roy",
    phone: "9123456780",
    email: "kabir.roy@example.com",
    city: "Bengaluru",
    registeredDate: "2026-09-19",
    totalSpent: 6499,
    ordersCount: 1
  },
  {
    id: 4,
    name: "Rhea Kapur",
    phone: "9810098100",
    email: "rhea.kapur@example.com",
    city: "Chandigarh",
    registeredDate: "2026-10-05",
    totalSpent: 2899,
    ordersCount: 1
  }
];

// Seed Orders with Fashion Statuses: Pending, Processing, Delivered
const INITIAL_ORDERS = [
  {
    id: "ORD-9421",
    customerId: 1,
    customerName: "Aarav Mehra",
    customerPhone: "9876543210",
    customerEmail: "aarav.mehra@example.com",
    itemId: 102,
    itemName: "Classic Oxford Cotton Shirt",
    size: "L",
    colorName: "French Blue",
    quantity: 2,
    unitPrice: 1899,
    totalPrice: 3798,
    date: "2026-10-18",
    status: "Delivered",
    paymentMode: "UPI"
  },
  {
    id: "ORD-9422",
    customerId: 2,
    customerName: "Pooja Singhania",
    customerPhone: "9823456789",
    customerEmail: "pooja.singh@example.com",
    itemId: 104,
    itemName: "Silk Charmeuse Evening Dress",
    size: "S",
    colorName: "Burgundy Wine",
    quantity: 1,
    unitPrice: 4799,
    totalPrice: 4799,
    date: "2026-10-19",
    status: "Processing",
    paymentMode: "Card"
  },
  {
    id: "ORD-9423",
    customerId: 3,
    customerName: "Kabir Roy",
    customerPhone: "9123456780",
    customerEmail: "kabir.roy@example.com",
    itemId: 101,
    itemName: "Milano Wool Blend Overcoat",
    size: "XL",
    colorName: "Camel",
    quantity: 1,
    unitPrice: 6499,
    totalPrice: 6499,
    date: "2026-10-20",
    status: "Pending",
    paymentMode: "Cash"
  },
  {
    id: "ORD-9424",
    customerId: 4,
    customerName: "Rhea Kapur",
    customerPhone: "9810098100",
    customerEmail: "rhea.kapur@example.com",
    itemId: 105,
    itemName: "Merino Knit Crewneck Sweater",
    size: "M",
    colorName: "Heather Charcoal",
    quantity: 1,
    unitPrice: 2899,
    totalPrice: 2899,
    date: "2026-10-20",
    status: "Processing",
    paymentMode: "UPI"
  }
];

const INITIAL_SUPPLIERS = [
  {
    id: 1,
    name: "Bombay Apparel Ltd.",
    contactPerson: "Rajesh Mehta",
    phone: "+91 98200 11223",
    email: "orders@bombayapparel.com",
    city: "Mumbai",
    category: "Shirts & Suiting"
  },
  {
    id: 2,
    name: "DenimCraft India",
    contactPerson: "Vikram Khurana",
    phone: "+91 98111 44556",
    email: "contact@denimcraft.in",
    city: "Ahmedabad",
    category: "Selvedge & Raw Denim"
  },
  {
    id: 3,
    name: "Vogue Fabricators",
    contactPerson: "Priya Sundaram",
    phone: "+91 98450 77889",
    email: "design@voguefabrics.com",
    city: "Bengaluru",
    category: "Silk & Evening Wear"
  },
  {
    id: 4,
    name: "Knitwear Hub Tirupur",
    contactPerson: "Senthil Kumar",
    phone: "+91 94430 33221",
    email: "yarn@tirupurknit.com",
    city: "Tirupur",
    category: "Merino & Cotton Knits"
  }
];

// Unified Storage API
const DB = {
  // --- Products ---
  getProducts: function () {
    const raw = localStorage.getItem("sc_products_v2");
    if (!raw) {
      localStorage.setItem("sc_products_v2", JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    try { return JSON.parse(raw); } catch (e) { return INITIAL_PRODUCTS; }
  },

  saveProducts: function (products) {
    localStorage.setItem("sc_products_v2", JSON.stringify(products));
  },

  addProduct: function (product) {
    const list = this.getProducts();
    product.id = Date.now();
    list.unshift(product);
    this.saveProducts(list);
    return product;
  },

  updateProduct: function (updated) {
    const list = this.getProducts();
    const idx = list.findIndex(p => Number(p.id) === Number(updated.id));
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updated };
      this.saveProducts(list);
      return true;
    }
    return false;
  },

  deleteProduct: function (id) {
    const list = this.getProducts();
    const filtered = list.filter(p => Number(p.id) !== Number(id));
    this.saveProducts(filtered);
    return true;
  },

  getProductById: function (id) {
    const list = this.getProducts();
    return list.find(p => Number(p.id) === Number(id));
  },

  // Alias for backward compatibility
  getInventory: function () { return this.getProducts(); },
  getItemById: function (id) { return this.getProductById(id); },
  updateItem: function (item) { return this.updateProduct(item); },
  deleteItem: function (id) { return this.deleteProduct(id); },

  // --- Customers ---
  getCustomers: function () {
    const raw = localStorage.getItem("sc_customers_v2");
    if (!raw) {
      localStorage.setItem("sc_customers_v2", JSON.stringify(INITIAL_CUSTOMERS));
      return INITIAL_CUSTOMERS;
    }
    try { return JSON.parse(raw); } catch (e) { return INITIAL_CUSTOMERS; }
  },

  saveCustomers: function (customers) {
    localStorage.setItem("sc_customers_v2", JSON.stringify(customers));
  },

  addCustomer: function (cust) {
    const list = this.getCustomers();
    cust.id = Date.now();
    cust.registeredDate = new Date().toISOString().split("T")[0];
    cust.totalSpent = cust.totalSpent || 0;
    cust.ordersCount = cust.ordersCount || 0;
    list.unshift(cust);
    this.saveCustomers(list);
    return cust;
  },

  findOrCreateCustomer: function (name, phone, email, city) {
    const list = this.getCustomers();
    let cust = list.find(c => c.phone === phone || (c.email && c.email.toLowerCase() === email.toLowerCase()));
    if (!cust) {
      cust = {
        id: Date.now(),
        name: name,
        phone: phone,
        email: email || "customer@store.in",
        city: city || "Local",
        registeredDate: new Date().toISOString().split("T")[0],
        totalSpent: 0,
        ordersCount: 0
      };
      list.push(cust);
      this.saveCustomers(list);
    }
    return cust;
  },

  // --- Orders ---
  getOrders: function () {
    const raw = localStorage.getItem("sc_orders_v2");
    if (!raw) {
      localStorage.setItem("sc_orders_v2", JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    try { return JSON.parse(raw); } catch (e) { return INITIAL_ORDERS; }
  },

  saveOrders: function (orders) {
    localStorage.setItem("sc_orders_v2", JSON.stringify(orders));
  },

  addOrder: function (order) {
    const orders = this.getOrders();
    order.id = "ORD-" + Math.floor(1000 + Math.random() * 9000);
    order.date = new Date().toISOString().split("T")[0];
    orders.unshift(order);
    this.saveOrders(orders);

    // Update product stock
    const products = this.getProducts();
    const product = products.find(p => Number(p.id) === Number(order.itemId));
    if (product && product.stock >= order.quantity) {
      product.stock -= Number(order.quantity);
      this.saveProducts(products);
    }

    // Update customer stats
    const customers = this.getCustomers();
    const cust = customers.find(c => c.phone === order.customerPhone || Number(c.id) === Number(order.customerId));
    if (cust) {
      cust.totalSpent = (Number(cust.totalSpent) || 0) + Number(order.totalPrice);
      cust.ordersCount = (Number(cust.ordersCount) || 0) + 1;
      this.saveCustomers(customers);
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

  // --- Suppliers ---
  getSuppliers: function () {
    const raw = localStorage.getItem("sc_suppliers_v2");
    if (!raw) {
      localStorage.setItem("sc_suppliers_v2", JSON.stringify(INITIAL_SUPPLIERS));
      return INITIAL_SUPPLIERS;
    }
    try { return JSON.parse(raw); } catch (e) { return INITIAL_SUPPLIERS; }
  },

  saveSuppliers: function (suppliers) {
    localStorage.setItem("sc_suppliers_v2", JSON.stringify(suppliers));
  },

  addSupplier: function (supplier) {
    const list = this.getSuppliers();
    supplier.id = Date.now();
    list.push(supplier);
    this.saveSuppliers(list);
    return supplier;
  },

  deleteSupplier: function (id) {
    const list = this.getSuppliers();
    const filtered = list.filter(s => Number(s.id) !== Number(id));
    this.saveSuppliers(filtered);
    return true;
  }
};
