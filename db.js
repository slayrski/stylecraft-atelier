// ==============================================================================
// StyleCraft Atelier - Backend API Client Layer
// Course: CSE326 Internet Programming
// Student: slayrski (B.Tech CSE First Year)
// Real REST Backend Communication with Auth, Verification & Admin Controls
// ==============================================================================

const API_BASE = (
  window.location.protocol === "file:" ||
  ((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") && window.location.port !== "3000")
) ? "http://localhost:3000" : "";

// Helper for HTTP requests
async function request(endpoint, options = {}) {
  const token = localStorage.getItem("sc_auth_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  try {
    const res = await fetch(API_BASE + endpoint, {
      ...options,
      headers
    });
    const data = await res.json();
    return { status: res.status, ok: res.ok, data };
  } catch (err) {
    console.error("Network or Backend Error:", err);
    return { status: 500, ok: false, data: { message: "Failed to connect to backend server." } };
  }
}

const DB = {
  // ============================================================================
  // AUTHENTICATION & PROFILE APIs
  // ============================================================================
  auth: {
    getToken: function () {
      return localStorage.getItem("sc_auth_token");
    },
    setToken: function (t) {
      if (t) localStorage.setItem("sc_auth_token", t);
      else localStorage.removeItem("sc_auth_token");
    },
    getCurrentUser: function () {
      const raw = localStorage.getItem("sc_user_profile");
      try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    },
    setCurrentUser: function (u) {
      if (u) localStorage.setItem("sc_user_profile", JSON.stringify(u));
      else localStorage.removeItem("sc_user_profile");
    },
    isAdmin: function () {
      const u = this.getCurrentUser();
      return u && u.role === "Administrator";
    },

    register: async function (name, email, password, outlet, phone) {
      const res = await request("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, outlet, phone })
      });
      return res;
    },

    verifyEmail: async function (email, code) {
      const res = await request("/api/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ email, code })
      });
      if (res.ok && res.data.token) {
        this.setToken(res.data.token);
        this.setCurrentUser(res.data.user);
      }
      return res;
    },

    resendCode: async function (email) {
      return await request("/api/auth/resend-code", {
        method: "POST",
        body: JSON.stringify({ email })
      });
    },

    login: async function (email, password) {
      const res = await request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      if (res.ok && res.data.token) {
        this.setToken(res.data.token);
        this.setCurrentUser(res.data.user);
      }
      return res;
    },

    getProfile: async function () {
      const res = await request("/api/auth/me", { method: "GET" });
      if (res.ok && res.data.user) {
        this.setCurrentUser(res.data.user);
      }
      return res;
    },

    updateProfile: async function (profileData) {
      const res = await request("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify(profileData)
      });
      if (res.ok && res.data.user) {
        this.setCurrentUser(res.data.user);
      }
      return res;
    },

    logout: async function () {
      await request("/api/auth/logout", { method: "POST" });
      this.setToken(null);
      this.setCurrentUser(null);
    }
  },

  // ============================================================================
  // PRODUCTS BACKEND APIs
  // ============================================================================
  products: {
    cached: [],
    getAll: async function () {
      const res = await request("/api/products", { method: "GET" });
      if (res.ok) {
        this.cached = res.data;
        return res.data;
      }
      return this.cached;
    },
    add: async function (product) {
      const res = await request("/api/products", {
        method: "POST",
        body: JSON.stringify(product)
      });
      if (res.ok) {
        this.cached.unshift(res.data);
        return res.data;
      }
      return null;
    },
    update: async function (product) {
      const res = await request(`/api/products/${product.id}`, {
        method: "PUT",
        body: JSON.stringify(product)
      });
      if (res.ok) {
        const idx = this.cached.findIndex(p => Number(p.id) === Number(product.id));
        if (idx !== -1) this.cached[idx] = res.data;
        return res.data;
      }
      return null;
    },
    updateStock: async function (id, stock) {
      const res = await request(`/api/products/${id}/stock`, {
        method: "PUT",
        body: JSON.stringify({ stock })
      });
      if (res.ok) {
        const product = this.cached.find(p => Number(p.id) === Number(id));
        if (product) product.stock = Number(stock);
        return res.data;
      }
      return null;
    },
    delete: async function (id) {
      const res = await request(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        this.cached = this.cached.filter(p => Number(p.id) !== Number(id));
        return true;
      }
      return false;
    },
    getById: function (id) {
      return this.cached.find(p => Number(p.id) === Number(id));
    }
  },

  // ============================================================================
  // ORDERS BACKEND APIs (WITH ADMIN FULL EDIT & DELETE)
  // ============================================================================
  orders: {
    cached: [],
    getAll: async function () {
      const res = await request("/api/orders", { method: "GET" });
      if (res.ok) {
        this.cached = res.data;
        return res.data;
      }
      return this.cached;
    },
    add: async function (order) {
      const res = await request("/api/orders", {
        method: "POST",
        body: JSON.stringify(order)
      });
      if (res.ok) {
        this.cached.unshift(res.data);
        return res.data;
      }
      return null;
    },
    updateStatus: async function (id, status) {
      const res = await request(`/api/orders/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const order = this.cached.find(o => o.id === id);
        if (order) order.status = status;
        return res.data;
      }
      return null;
    },
    updateOrder: async function (id, updateData) {
      const res = await request(`/api/orders/${id}`, {
        method: "PUT",
        body: JSON.stringify(updateData)
      });
      if (res.ok) {
        const idx = this.cached.findIndex(o => o.id === id);
        if (idx !== -1) this.cached[idx] = res.data;
        return res.data;
      }
      return null;
    },
    deleteOrder: async function (id) {
      const res = await request(`/api/orders/${id}`, { method: "DELETE" });
      if (res.ok) {
        this.cached = this.cached.filter(o => o.id !== id);
        return true;
      }
      return false;
    },
    getById: function (id) {
      return this.cached.find(o => o.id === id);
    }
  },

  // ============================================================================
  // CUSTOMERS BACKEND APIs
  // ============================================================================
  customers: {
    cached: [],
    getAll: async function () {
      const res = await request("/api/customers", { method: "GET" });
      if (res.ok) {
        this.cached = res.data;
        return res.data;
      }
      return this.cached;
    },
    add: async function (cust) {
      const res = await request("/api/customers", {
        method: "POST",
        body: JSON.stringify(cust)
      });
      if (res.ok) {
        this.cached.unshift(res.data);
        return res.data;
      }
      return null;
    }
  },

  // ============================================================================
  // SUPPLIERS BACKEND APIs
  // ============================================================================
  suppliers: {
    cached: [],
    getAll: async function () {
      const res = await request("/api/suppliers", { method: "GET" });
      if (res.ok) {
        this.cached = res.data;
        return res.data;
      }
      return this.cached;
    },
    add: async function (sup) {
      const res = await request("/api/suppliers", {
        method: "POST",
        body: JSON.stringify(sup)
      });
      if (res.ok) {
        this.cached.push(res.data);
        return res.data;
      }
      return null;
    },
    delete: async function (id) {
      const res = await request(`/api/suppliers/${id}`, { method: "DELETE" });
      if (res.ok) {
        this.cached = this.cached.filter(s => Number(s.id) !== Number(id));
        return true;
      }
      return false;
    }
  }
};
