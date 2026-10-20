# StyleCraft Atelier — Clothing Store & Inventory Management System

**Course:** CSE326 Internet Programming  
**Branch:** B.Tech Computer Science & Engineering (1st Year)  
**Author:** slayrski (`goravbhardwaj2@gmail.com`)  
**Architecture:** Frontend Single Page Application (SPA) + Node.js REST API Backend + Disk JSON Database  

---

## 1. Project Overview

**StyleCraft Atelier** is a responsive web-based boutique management system designed for apparel retail stores. It features a fashion-inspired visual aesthetic (warm off-white canvas, deep charcoal sidebar, and muted burgundy accents) with complete store operations:

- **Dashboard:** Real-time metrics for products, daily sales, low-stock warnings, and pending orders with storage capacity tracking (`<progress>`).
- **Products & Catalog:** Add and edit garments with multiple sizes (XS to 34), color swatches (Camel, Indigo, Burgundy, etc.), prices (`<del>` MRP vs `<ins>` Sale), and descriptions.
- **Inventory Tracker:** Monitor size allocation, live stock health badges, and one-click restock actions.
- **Orders & Dispatch:** Create customer bills with live calculation, automatic stock deduction, and status tracking (`Pending`, `Processing`, `Delivered`).
- **Customer Directory:** Register clients, track purchase frequency, lifetime spend, and view individual order histories.
- **Sales Reports:** Category revenue distribution bar chart and best-selling garment leaderboard.
- **Suppliers Directory:** Approved fabric mills and textile wholesaler records.
- **Authentication & Security:** User registration with 6-digit email verification, persistent sessions, and pre-configured Administrator access.

---

## 2. Administrator Access Credentials

The backend comes pre-loaded with administrative accounts that have full override privileges across sales, stock, and records:

| Account | Login ID / Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Primary Admin** | `admin` *(or `admin@stylecraft.in`)* | `admin123` | Full control: edit sales, direct stock override, catalog deletion |
| **Store Director** | `owner` *(or `owner@stylecraft.in`)* | `owner123` | Full executive access |

> Both admin accounts are **pre-verified** in the database for instant access.  
> You can also click the **"Fill Admin Credentials (admin / admin123)"** button on the sign-in modal.

---

## 3. How to Run the Project

### Option A: One-Click Launcher (Recommended for Windows)
Double-click the **`start.bat`** file in the project folder.  
It will automatically launch the Node.js backend server and open **`http://localhost:3000`** in your default web browser.

### Option B: Terminal / PowerShell
1. Open PowerShell and navigate to the project directory:
   ```powershell
   cd "C:\Users\gorav\OneDrive\html_project"
   ```
2. Start the backend server:
   ```powershell
   node server.js
   ```
3. Open your browser and go to:
   ```
   http://localhost:3000
   ```

---

## 4. File Structure

```
html_project/
│
├── index.html            # Main Single-Page Application (HTML5 Semantic Structure)
├── style.css             # Fashion-inspired CSS (Charcoal sidebar, off-white canvas)
├── db.js                 # Frontend REST API client (Fetch & state management)
├── server.js             # Node.js HTTP backend server (Auth, email verification & APIs)
├── start.bat             # One-click Windows desktop launcher
├── README.md             # Project documentation & presentation guide
├── supabase-schema.sql   # Optional PostgreSQL schema for Supabase cloud sync
└── data/
    └── store.json        # Persistent JSON disk database (users, products, orders, etc.)
```

---

## 5. Academic Syllabus Alignment (CSE326 Unit 1 & 2)

This project was built to demonstrate mastery of the concepts taught in the CSE326 course slides:

| Topic | HTML5 Elements Used | Slide Mapping | Practical Role in Application |
| :--- | :--- | :--- | :--- |
| **Boilerplate & Metadata** | `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta charset="UTF-8">`, `<meta name="viewport">`, `<title>`, `<link>` | Unit 1 (Slides 15-25) | Responsive viewport scaling, stylesheet connection, and UTF-8 encoding |
| **Semantic Page Layout** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` | Unit 2 (Slides 43-52, 126) | Complete structural hierarchy without generic `<div>` clutter |
| **Semantic Text Formatting** | `<strong>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<abbr>`, `<code>` | Unit 2 (Slides 1-19, 129) | `<del>` for original MRP vs `<ins>` for discounted sale price; `<mark>` for status badges; `<abbr>` for SKU |
| **Progress Indicator** | `<progress value="..." max="...">` | Unit 2 (Slide 78) | Dynamic warehouse storage capacity progress bar |
| **Form Controls** | `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>`, `<button>` | Unit 2 (Slides 61-98, 127) | Product specifications, sales billing, customer registration, and supplier forms |
| **Input Types & Validation** | `text`, `number`, `password`, `email`, `tel`, `date`, `radio`, `checkbox`, `required`, `min`, `max` | Unit 2 (Slides 64-98) | Strict client-side and backend validation rules |
| **Data Tables** | `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `colspan` | Unit 2 (Slides 99-110) | Tabular records for inventory, customer orders, and approved suppliers |
| **Contact Information** | `<address>` | Unit 2 (Slide 54) | Store headquarters and email link in semantic footer |

---

## 6. Examiner Presentation Walkthrough

When presenting this project to your teacher or examiner, follow this recommended sequence:

### Step 1: Login & Authentication Demo
1. Open `http://localhost:3000`.
2. Click **"Fill Admin Credentials"** and sign in as `admin`.
3. Mention to the teacher: *"The application features a real backend session manager with SHA-256 password hashing and email verification codes."*

### Step 2: Adding a Garment (Products & Catalog)
1. Navigate to **Products & Catalog** and click **"+ New Product"**.
2. Fill in:
   - Name: *Tailored Linen Blazer*
   - Category: *Outerwear*
   - Sizes: Check *M*, *L*, *XL*
   - Colour: Select *Camel* or *Burgundy Wine*
   - Original MRP: `5999`
   - Sale Price: `4499`
   - Stock Units: `15`
3. Click **"Save Garment"**.
4. Point out to the teacher: *"Notice the use of `<fieldset>` and `<legend>` for grouping, along with `<del>` for MRP and `<ins>` for the sale price as covered in Unit 2 Slide 6."*

### Step 3: Inventory Tracking & Admin Override
1. Navigate to **Inventory Tracker**.
2. Show the real-time size allocation pills and the stock health badge.
3. Demonstrate Admin privileges: Click **"Set Stock"** and change the quantity to `20`.
4. Point out: *"The change is saved directly to our backend database file `data/store.json`."*

### Step 4: Customer Registration & Billing
1. Go to **Customer Directory** and register a client (e.g., *Aarav Sharma*, `9876543210`, *New Delhi*).
2. Switch to **Orders & Dispatch**.
3. Select *Aarav Sharma* and your newly added garment.
4. Set quantity to `2`. Watch the live bill total calculate automatically.
5. Click **"Generate Bill & Confirm Sale"**.
6. Point out: *"Stock was automatically deducted from 20 to 18 units in the inventory."*

### Step 5: Sales Reports & Order Editing
1. Switch to **Sales Reports**.
2. Show the interactive pure CSS/SVG revenue bar chart and the Best-Sellers leaderboard.
3. Switch back to **Orders & Dispatch** and click **"Edit"** on the order to change its fulfillment status from `Pending` to `Delivered`.

---

## 7. Common Viva / Examiner Questions & Answers

**Q1: Why did you use semantic tags like `<article>`, `<section>`, and `<nav>` instead of `<div>`?**  
*Answer:* Semantic HTML tags give meaning to the content, which improves SEO discoverability, enables screen readers to assist visually impaired users, and produces cleaner, maintainable code hierarchy as taught in Unit 2 Slides 43–52.

**Q2: What is the difference between `<del>` / `<ins>` and `<b>` / `<i>`?**  
*Answer:* `<b>` and `<i>` are purely visual (presentational) tags. `<del>` and `<ins>` are logical/semantic elements that convey meaning—indicating that text was replaced or discounted, which is ideal for showing original MRP versus current sale price (Unit 2 Slide 6).

**Q3: How does the client talk to the server?**  
*Answer:* The single-page interface communicates with our Node.js HTTP server via standard REST API endpoints using asynchronous JavaScript `fetch()` calls. Data is persisted on the server inside `data/store.json`.
