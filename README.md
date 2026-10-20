# 👔 StyleCraft Garments - Clothing Store Management System
**Course:** CSE326 Internet Programming  
**Branch:** B.Tech Computer Science & Engineering (1st Year)  
**Author:** slayrski (`goravbhardwaj2@gmail.com`)  

---

## 📌 Project Overview
**StyleCraft Garments** is a responsive, multi-page web application designed for boutique and clothing retail store inventory, order billing, and supplier management.

It organizes all necessary garment data, tracks low-stock thresholds, calculates promotional discounts using `<del>` and `<ins>` tags, supports real-time customer billing with automatic stock reduction, and monitors storage capacity using the native HTML5 `<progress>` element.

---

## 📂 Project Structure & Pages

1. **`index.html` (Store Dashboard & Summary):**
   - Summary statistics (Total Products, Stock Units, Low Stock Warnings, Valuation).
   - Warehouse capacity progress bar (`<progress>`).
   - Side-by-side tables for low-stock alerts and recent customer orders.
   - Quick navigation shortcuts.

2. **`inventory.html` (Garment Catalog & Filtering):**
   - Real-time search filter by garment name or fabric.
   - Category filtering (Men, Women, Kids, Unisex, Outerwear).
   - Stock level filtering (In Stock, Low Stock, Out of Stock).
   - Semantic table showing `<del>` MRP vs `<ins>` Sale Price.
   - Quick +10 Restock, Edit, and Delete action buttons.

3. **`add-item.html` (Product Entry & Edit Form):**
   - Structured `<form>` with multiple `<fieldset>` and `<legend>` blocks.
   - Input validation (Mandatory fields, size radio buttons, price checks).
   - Dual-mode support (Adds new item or pre-fills to edit existing item).

4. **`orders.html` (Customer Billing & Order Tracking):**
   - Live billing calculator (Price &times; Quantity).
   - Automatic inventory deduction upon sale confirmation.
   - Order fulfillment pipeline (`Pending` &rarr; `Packed` &rarr; `Completed` &rarr; `Cancelled`).
   - Revenue and orders summary.

5. **`suppliers.html` (Vendor & Wholesaler Records):**
   - Approved textile suppliers directory.
   - Form to register new suppliers.
   - Auto-syncs into the garment entry form's supplier dropdown.

6. **`style.css` (Responsive CSS Styling):**
   - Clean, human-written first-year styles using CSS custom variables and Flexbox.
   - Mobile-first responsive media queries (`@media (max-width: 768px)`).

7. **`db.js` & `supabase-schema.sql`:**
   - Client storage layer with initial seed clothing items.
   - Seamless LocalStorage fallback (works offline instantly with zero errors).
   - PostgreSQL schema for live Supabase deployment.

---

## 🎓 HTML5 Elements & PPTX Syllabus Mapping (CSE326)

This project strictly adheres to the course materials provided in **UNIT 1** and **UNIT 2**:

| Category | HTML Tags Used | Slide Reference | Purpose in Project |
| :--- | :--- | :--- | :--- |
| **Document Structure** | `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<link>`, `<body>` | Unit 1 (Slides 15–25) | Responsive viewport boilerplate & CSS links |
| **Page Layout** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` | Unit 2 (Slides 43–52, 126) | Semantic layout without `<div>` soup |
| **Text Formatting** | `<strong>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<abbr>`, `<code>` | Unit 2 (Slides 1–19, 129) | MRP discount (<del>/<ins>), stock badges (<mark>), SKU (<abbr>) |
| **Forms** | `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>`, `<button>` | Unit 2 (Slides 61–98, 127) | Apparel specifications & customer billing forms |
| **Input Types** | `text`, `number`, `date`, `tel`, `email`, `radio`, `reset`, `submit` | Unit 2 (Slides 64–74) | Data collection with client-side validation |
| **Visual Progress** | `<progress value="..." max="...">` | Unit 2 (Slide 78) | Live warehouse storage capacity utilization bar |
| **Tables** | `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `colspan` | Unit 2 (Slides 99–110) | Clean tabular display for inventory, orders, and suppliers |
| **Contact Info** | `<address>` | Unit 2 (Slide 54) | Physical boutique address and support contact in footer |

---

## 🚀 How to Run the Project

1. Simply double-click **`index.html`** in your file explorer to open it in any web browser (Chrome, Edge, Firefox, Safari).
2. Or open the folder in VS Code and use the **Live Server** extension.
3. No build tools (npm, webpack) required! Works instantly.

---

## ☁️ Connecting Supabase (Optional Cloud Sync)
1. Log in to your Supabase Dashboard and create a new project.
2. Open the **SQL Editor** tab in Supabase and run the SQL code from [`supabase-schema.sql`](supabase-schema.sql).
3. Paste your `SUPABASE_URL` and `SUPABASE_ANON_KEY` inside `db.js`.
