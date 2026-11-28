# StyleHub – Luxury Fashion & Apparel E-Commerce Website

**Data Alcott Systems Web Development Internship Project**  
- **Task ID:** `WD-EC-002`  
- **Student Code:** `DAS-EC-002`  
- **Company:** Data Alcott Systems  
- **Task Reference Link:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

---

## 🌟 1. Project Overview

**StyleHub** is a modern, responsive fashion and apparel e-commerce web application engineered to deliver a luxurious haute couture shopping experience. Built strictly with **HTML5, CSS3, and Vanilla JavaScript** without relying on heavy frameworks or external backend dependencies, the platform demonstrates full-stack frontend capabilities with state persistence powered by browser `LocalStorage`.

From an interactive hero runway and multi-department catalog (Men, Women, Kids) to dynamic live filtering, multi-item cart drawer, coupon redemption, simulated checkout, and patron order tracking, StyleHub embodies enterprise-grade design principles and high aesthetic standards.

---

## 🎨 2. Design System & Brand Palette

The visual identity was designed to reflect an elite luxury fashion atelier, balancing high-contrast typography with soft warmth:

| Color Component | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Primary Pink** | `#E91E63` | Accent highlights, CTA buttons, discount badges, active tags |
| **Dark Navy** | `#1A1A2E` | Primary typography, header, hero backdrop, luxury cards |
| **Metallic Gold** | `#D4AF37` | Premium accents, crown badges, ratings, VIP insignias |
| **Light Background** | `#FFF5F8` | Subtle pink tinted ambient canvas, table highlights |
| **Pure White** | `#FFFFFF` | Card backgrounds, crisp clean surfaces, input fields |

### Typography
- **Headings & Display:** `Playfair Display` (Google Fonts) – Sophisticated serif for couture elegance.
- **Body & Interface:** `Plus Jakarta Sans` (Google Fonts) – Modern geometric sans-serif for crystal-clear readability and mobile navigation.
- **Icons:** Font Awesome 6.5.1 (SVG-backed vector icons).

---

## 🚀 3. Technologies Used

- **HTML5:** Semantic architecture (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), fully accessible markup with ARIA roles and labels.
- **CSS3:** Custom design tokens (CSS variables), CSS Grid, Flexbox, smooth transitions, glassmorphism, responsive media queries, and animated micro-interactions.
- **Vanilla JavaScript (ES6+):** Pure modular JavaScript managing single-page application (SPA) hash routing, live catalog search, multi-faceted filtering, cart calculations, coupon logic, simulated payments, form validations, and `LocalStorage` sync.
- **LocalStorage API:** Persistent client-side data store for cart items, wishlist, user accounts, addresses, and order history.
- **No external UI libraries or frameworks** (Zero React, Angular, or Vue).

---

## 📁 4. Project Folder Structure

```text
StyleHub/
│
├── index.html              # Main application entry point (all views & templates)
├── style.css               # Comprehensive CSS3 stylesheet and design system
├── script.js               # Core application logic, catalog, cart & checkout engine
├── README.md               # Complete internship project documentation
│
├── assets/
│   ├── icons/
│   │   ├── logo.svg        # Official StyleHub brand vector mark
│   │   └── favicon.svg     # High-resolution browser crown favicon
│   ├── banners/
│   │   └── sale-badge.svg  # Seasonal promotional vector insignia
│   └── images/             # Product photography and lookbook assets
│
└── screenshots/
    └── README.md           # Visual capture guide for internship review
```

---

## 🛍️ 5. Product Catalog Specifications

The catalog features **24 distinct fashion apparel items** (exceeding the minimum requirement of 18) categorized across Men, Women, and Kids:

### 👔 Men's Collection (8 Styles)
1. **Tailored Italian Linen Casual Shirt** (Casual Shirts) – ₹1,899 (Orig: ₹3,499, 45% OFF)
2. **Supima Cotton Minimalist Crewneck T-Shirt** (T-Shirts) – ₹899 (Orig: ₹1,499, 40% OFF)
3. **Vintage Indigo Slim Fit Stretch Denim Jeans** (Denim Jeans) – ₹2,499 (Orig: ₹4,299, 42% OFF)
4. **Modern Classic Pleated Formal Trousers** (Formal Trousers) – ₹2,199 (Orig: ₹3,699, 40% OFF)
5. **Urban Glide Leather Low-Top Sneakers** (Sneakers) – ₹3,299 (Orig: ₹5,999, 45% OFF)
6. **Heritage Quilted Suede Bomber Jacket** (Jackets) – ₹4,499 (Orig: ₹7,999, 44% OFF)
7. **Royal Oxford Weave Business Formal Shirt** (Formal Shirts) – ₹2,099 (Orig: ₹3,499, 40% OFF)
8. **Urban Sherpa Corduroy Trucker Jacket** (Jackets) – ₹3,799 (Orig: ₹6,499, 41% OFF)

### 👗 Women's Collection (8 Styles)
9. **French Riviera Silk Chiffon Floral Dress** (Floral Dresses) – ₹3,199 (Orig: ₹5,499, 42% OFF)
10. **Puff Sleeve Ribbed Satin Crop Top** (Tops) – ₹1,199 (Orig: ₹1,999, 40% OFF)
11. **High-Rise Sculpting Flare Denim Jeans** (Jeans) – ₹2,599 (Orig: ₹4,199, 38% OFF)
12. **Handcrafted Zari Embroidered Anarkali Kurta Set** (Ethnic Wear) – ₹4,899 (Orig: ₹8,999, 45% OFF)
13. **Artisan Structured Vegan Leather Handbag** (Handbags) – ₹2,799 (Orig: ₹4,599, 39% OFF)
14. **Gilded Stiletto Ankle-Strap Evening Heels** (Heels) – ₹3,499 (Orig: ₹5,999, 41% OFF)
15. **Boho Tiered Maxi Sundress in Pastel Peach** (Floral Dresses) – ₹2,899 (Orig: ₹4,799, 40% OFF)
16. **Pure Chanderi Silk Banarasi Dupatta Kurti** (Ethnic Wear) – ₹3,999 (Orig: ₹6,999, 43% OFF)

### 🧒 Kids' Collection (8 Styles)
17. **Dino-Explorer Organic Cotton Graphic T-Shirt** (Boys T-Shirts) – ₹649 (Orig: ₹1,099, 41% OFF)
18. **Princess Twirl Tulle Party Dress** (Girls Dresses) – ₹1,499 (Orig: ₹2,499, 40% OFF)
19. **Ultra-Soft Bamboo Cotton Newborn Romper Set** (Baby Clothing) – ₹899 (Orig: ₹1,599, 44% OFF)
20. **Lightweight Breathable LED Light Sneakers** (Kids Shoes) – ₹1,299 (Orig: ₹2,199, 41% OFF)
21. **Cozy Teddy Fleece Hooded Winter Jacket** (Kids Jackets) – ₹1,799 (Orig: ₹2,999, 40% OFF)
22. **Mini Adventure Polarized Sunglasses & Hat Set** (Accessories) – ₹599 (Orig: ₹999, 40% OFF)
23. **Playground Denim Dungarees with Striped Tee** (Baby Clothing) – ₹1,399 (Orig: ₹2,299, 39% OFF)
24. **Festive Silk Kurta Pajama with Nehru Jacket** (Kids Ethnic) – ₹1,999 (Orig: ₹3,499, 43% OFF)

*Each product includes: Product ID, Title, High-Resolution Unsplash Image, Alternate Gallery, Indian Rupee (₹) Price, Original Price, Discount Percentage, Category, Type, Sizes, Color Swatches, Detailed Story Description, Star Rating, and Customer Reviews Count.*

---

## ⚡ 6. Key Features & Functionality

### 1. Seamless Multi-Page Navigation (Hash-Based SPA)
- Works without page refreshes, preserving state, scroll position, and cart changes.
- Direct URL hash links: `#home`, `#shop`, `#men`, `#women`, `#kids`, `#product/<id>`, `#cart`, `#checkout`, `#auth`, `#account`, `#wishlist`, `#about`, `#contact`.

### 2. Intelligent Catalog Filtering & Search
- **Live Search Bar:** Instant predictive dropdown previews and keyword highlighting.
- **Category Filter:** Instant toggles for Men, Women, Kids, or All Departments.
- **Price Range Slider:** Real-time filter ranging from ₹500 to ₹10,000.
- **Size Selector:** XS, S, M, L, XL, XXL.
- **Color Palette Picker:** Black, White, Blue, Pink, Beige, Green, Gold.
- **Multi-Sort:** Price (Low-to-High / High-to-Low), Customer Rating, Discount %, and Alphabetical.
- **Active Filter Badges:** Displays active constraints with one-click dismiss buttons.

### 3. Product Details Page
- Multi-image zoom gallery with thumbnail switching.
- Interactive color radio selector and size chip selector.
- Quantity adjustment with boundary limits.
- **Add to Shopping Bag** (opens slide-in drawer).
- **Instant Buy** (direct leap to checkout).
- Collapsible garment care and shipping accordion tabs.
- Dynamic related recommendations grid.
- Modal universal size guide chart.

### 4. Shopping Cart System
- **Slide-in Mini Cart Drawer:** Quick overview of bag items with live subtotal.
- **Free Delivery Progress Bar:** Shows progress towards free shipping for orders over ₹999.
- **Full Cart Page (`#cart`):** Complete table breakdown with quantity controls, garment removal, and voucher code field.
- **Automatic Calculations:** Subtotal, discount deduction, GST, and final total.

### 5. Privilege Voucher Codes
- `DAS20`: **20% OFF** (Data Alcott Systems privilege code).
- `STYLE10`: **10% OFF** (Mid-season sale code).
- `FIRST500`: **₹500 flat discount** (Newsletter welcome gift).

### 6. Simulated Checkout & Payment
- Multi-step customer delivery address collection with rigorous client-side validation (10-digit mobile, 6-digit PIN code, valid email).
- **Payment Method Simulator:**
  - Cash on Delivery (COD).
  - UPI Demo (instant simulated VPA transaction).
  - Credit / Debit Card Demo (simulated card authorization).
- Generates unique demo order IDs (e.g., `SH-2026-94821`).
- Itemized invoice receipt screen with printable layout (`window.print()`).

### 7. Authentication & User Profile
- Tabbed Login and Registration forms with validation.
- **One-Click Quick Demo Login:** Instantly authenticates test user without manual typing.
- Dedicated **My Account Dashboard:**
  - Personal profile editor (name, phone, preferred city).
  - Order history with simulated 4-stage tracking timeline (Confirmed &rarr; Packed &rarr; In Transit &rarr; Delivered).
  - Stored shipping addresses manager.
  - Quick access to saved wishlist garments.

### 8. Interactive Touchpoints
- Floating toast notification system for instant feedback.
- Mobile bottom app navigation bar (Home, Explore, Wishlist, Bag, Account).
- Responsive mobile side drawer menu.
- Contact form with instant confirmation toasts.
- Interactive store locator and Google Maps styled card.
- Live countdown sale timer.

---

## 💻 7. How to Run the Website

### Option A: Direct Browser Launch (Simplest)
1. Navigate to the project directory:  
   `c:\Users\YASHWANTH J\Desktop\INTERNSHIP PROJECT\`
2. Double-click `index.html` to open it in any modern browser (Google Chrome, Microsoft Edge, Firefox, Safari).

### Option B: Local Development Server (Recommended)
You can run a lightweight local HTTP server using Node.js or Python:

#### Using Node.js `npx serve`:
```bash
npx serve .
```
Then open `http://localhost:3000` in your web browser.

#### Using Node.js `http-server`:
```bash
npx http-server -p 8080 -c-1
```
Then open `http://localhost:8080`.

#### Using Python (if installed):
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

---

## 🔑 8. Demo Credentials & Test Data

For testing the authentication and checkout workflows without registering a new account:

- **Quick Demo Login Button:** Available directly on the `#auth` page.
- **Demo Email:** `yashwanth@example.com`
- **Demo Password:** `password123`
- **Demo Promo Code:** `DAS20` (20% Off) or `STYLE10` (10% Off)

---

## 📱 9. Responsive Breakpoints

StyleHub has been tested across all standard viewport dimensions:
- **Desktop Displays:** `1200px` and above (4-column product grids, persistent header).
- **Laptops / Tablets (Landscape):** `992px – 1199px` (3-column grids, collapsible filters).
- **Tablets (Portrait):** `768px – 991px` (2-column grids, slide drawer).
- **Mobile Phones:** `< 768px` (Native app feel, bottom navigation bar, single/dual column grids, full-width inputs).

---

## 📋 10. Student & Submission Information

- **Internship Host:** Data Alcott Systems
- **Domain:** Web Development
- **Project Title:** StyleHub – Fashion & Apparel E-Commerce Website
- **Task ID:** `WD-EC-002`
- **Student Code:** `DAS-EC-002`
- **Reference URL:** [Data Alcott Systems Internship Portal](https://www.freeinternships.in/blog/)
