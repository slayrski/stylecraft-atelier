// ==============================================================================
// StyleCraft Atelier - Management & Data Layer
// Course: CSE326 Internet Programming
// Student: slayrski (B.Tech CSE First Year)
// Clean Slate: Real data entry only, zero pre-filled mock data
// ==============================================================================

// Reset legacy demo data once to ensure a clean slate
(function cleanLegacyDemoData() {
  if (!localStorage.getItem("sc_clean_slate_active")) {
    localStorage.removeItem("sc_products_v2");
    localStorage.removeItem("sc_customers_v2");
    localStorage.removeItem("sc_orders_v2");
    localStorage.removeItem("sc_suppliers_v2");
    localStorage.removeItem("cloth_store_inventory");
    localStorage.removeItem("cloth_store_orders");
    localStorage.removeItem("cloth_store_suppliers");
    localStorage.setItem("sc_clean_slate_active", "true");
  }
})();

// Empty Initial Datasets
const INITIAL_PRODUCTS = [];
const INITIAL_CUSTOMERS = [];
const INITIAL_ORDERS = [];
const INITIAL_SUPPLIERS = [];

// Unified Storage API
const DB = {
  // --- Products ---
  getProducts: function () {
    const raw = localStorage.getItem("sc_products_clean");
    if (!raw) return INITIAL_PRODUCTS;
    try { return JSON.parse(raw); } catch (e) { return INITIAL_PRODUCTS; }
  },

  saveProducts: function (products) {
    localStorage.setItem("sc_products_clean", JSON.stringify(products));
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
    this.saveProducts(list);
    return true;
  },

  getProductById: function (id) {
    const list = this.getProducts();
    return list.find(p => Number(p.id) === Number(id));
  },

  // --- Customers ---
  getCustomers: function () {
    const raw = localStorage.getItem("sc_customers_clean");
    if (!raw) return INITIAL_CUSTOMERS;
    try { return JSON.parse(raw); } catch (e) { return INITIAL_CUSTOMERS; }
  },

  saveCustomers: function (customers) {
    localStorage.setItem("sc_customers_clean", JSON.stringify(customers));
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

  // --- Orders ---
  getOrders: function () {
    const raw = localStorage.getItem("sc_orders_clean");
    if (!raw) return INITIAL_ORDERS;
    try { return JSON.parse(raw); } catch (e) { return INITIAL_ORDERS; }
  },

  saveOrders: function (orders) {
    localStorage.setItem("sc_orders_clean", JSON.stringify(orders));
  },

  addOrder: function (order) {
    const orders = this.getOrders();
    order.id = "ORD-" + Math.floor(1000 + Math.random() * 9000);
    order.date = new Date().toISOString().split("T")[0];
    orders.unshift(order);
    this.saveOrders(orders);

    // Deduct stock from the product
    const products = this.getProducts();
    const product = products.find(p => Number(p.id) === Number(order.itemId));
    if (product && product.stock >= order.quantity) {
      product.stock -= Number(order.quantity);
      this.saveProducts(products);
    }

    // Update customer lifetime metrics
    const customers = this.getCustomers();
    const cust = customers.find(c => Number(c.id) === Number(order.customerId) || c.phone === order.customerPhone);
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
    const raw = localStorage.getItem("sc_suppliers_clean");
    if (!raw) return INITIAL_SUPPLIERS;
    try { return JSON.parse(raw); } catch (e) { return INITIAL_SUPPLIERS; }
  },

  saveSuppliers: function (suppliers) {
    localStorage.setItem("sc_suppliers_clean", JSON.stringify(suppliers));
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
  },

  // Reset all data completely
  clearAllData: function () {
    localStorage.removeItem("sc_products_clean");
    localStorage.removeItem("sc_customers_clean");
    localStorage.removeItem("sc_orders_clean");
    localStorage.removeItem("sc_suppliers_clean");
  }
};
