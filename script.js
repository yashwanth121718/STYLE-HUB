/**
 * STYLEHUB - LUXURY FASHION & APPAREL E-COMMERCE APPLICATION
 * Company: Data Alcott Systems
 * Task ID: WD-EC-002 | Student Code: DAS-EC-002
 * Technologies: HTML5, CSS3, Vanilla JavaScript, LocalStorage
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. SAMPLE PRODUCT CATALOG (24 CURATED STYLES ACROSS MEN, WOMEN, KIDS)
     ========================================================================== */
  const PRODUCTS = [
    // --- MEN'S COLLECTION (8 Products) ---
    {
      id: 'sh-men-01',
      name: 'Tailored Italian Linen Casual Shirt',
      category: 'men',
      type: 'Casual Shirts',
      price: 1899,
      originalPrice: 3499,
      discount: 45,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Sky Blue', hex: '#6ba4b8' },
        { name: 'Crisp White', hex: '#ffffff' },
        { name: 'Olive Sage', hex: '#63705a' }
      ],
      description: 'Hand-woven from 100% fine flax grown in northern Italy. Features a soft cutaway collar, mother-of-pearl buttons, and a relaxed tailored drape designed for warm tropical elegance.',
      tags: ['trending', 'bestseller']
    },
    {
      id: 'sh-men-02',
      name: 'Supima Cotton Minimalist Crewneck T-Shirt',
      category: 'men',
      type: 'T-Shirts',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      rating: 4.7,
      reviews: 215,
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Onyx Black', hex: '#1a1a1a' },
        { name: 'Pure White', hex: '#ffffff' },
        { name: 'Sand Beige', hex: '#d2b48c' }
      ],
      description: 'Crafted from extra-long staple Supima cotton for unmatched softness, strength, and vibrant color retention after countless washes.',
      tags: ['bestseller']
    },
    {
      id: 'sh-men-03',
      name: 'Vintage Indigo Slim Fit Stretch Denim Jeans',
      category: 'men',
      type: 'Denim Jeans',
      price: 2499,
      originalPrice: 4299,
      discount: 42,
      rating: 4.9,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Classic Blue', hex: '#1e3a8a' },
        { name: 'Washed Grey', hex: '#64748b' },
        { name: 'Jet Black', hex: '#111827' }
      ],
      description: 'Authentic 12.5 oz selvedge-inspired denim woven with 2% elastane for unrestricted movement. Finished with artisanal hand-whiskering and antique brass rivets.',
      tags: ['trending']
    },
    {
      id: 'sh-men-04',
      name: 'Modern Classic Pleated Formal Trousers',
      category: 'men',
      type: 'Formal Trousers',
      price: 2199,
      originalPrice: 3699,
      discount: 40,
      rating: 4.6,
      reviews: 76,
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Charcoal Grey', hex: '#374151' },
        { name: 'Navy Blue', hex: '#1e3a8a' },
        { name: 'Khaki Tan', hex: '#d2b48c' }
      ],
      description: 'A contemporary take on sartorial tailoring. Single pleat front, side tab adjusters, and a clean taper that lands immaculately above dress loafers.',
      tags: ['new']
    },
    {
      id: 'sh-men-05',
      name: 'Urban Glide Leather Low-Top Sneakers',
      category: 'men',
      type: 'Sneakers',
      price: 3299,
      originalPrice: 5999,
      discount: 45,
      rating: 4.9,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Minimalist White', hex: '#ffffff' },
        { name: 'Tan Brown', hex: '#92400e' },
        { name: 'Midnight Black', hex: '#111827' }
      ],
      description: 'Buttery full-grain calfskin upper paired with a cushioned cupsole and memory-foam arch support. The quintessential luxury sneaker for any ensemble.',
      tags: ['trending', 'bestseller']
    },
    {
      id: 'sh-men-06',
      name: 'Heritage Quilted Suede Bomber Jacket',
      category: 'men',
      type: 'Jackets',
      price: 4499,
      originalPrice: 7999,
      discount: 44,
      rating: 4.9,
      reviews: 84,
      image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Cognac Brown', hex: '#78350f' },
        { name: 'Military Green', hex: '#2e7d32' },
        { name: 'Obsidian Black', hex: '#111827' }
      ],
      description: 'Constructed from velvety vegan suede with insulated diamond quilting, rib-knit trims, and gunmetal two-way zippers. An enduring autumn statement.',
      tags: ['new']
    },
    {
      id: 'sh-men-07',
      name: 'Royal Oxford Weave Business Formal Shirt',
      category: 'men',
      type: 'Formal Shirts',
      price: 2099,
      originalPrice: 3499,
      discount: 40,
      rating: 4.7,
      reviews: 65,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'French Blue', hex: '#1e3a8a' },
        { name: 'Soft White', hex: '#ffffff' }
      ],
      description: 'Heavyweight two-ply 80s yarn Oxford cloth with a firm semi-spread collar that commands respect in every boardroom presentation.',
      tags: []
    },
    {
      id: 'sh-men-08',
      name: 'Urban Sherpa Corduroy Trucker Jacket',
      category: 'men',
      type: 'Jackets',
      price: 3799,
      originalPrice: 6499,
      discount: 41,
      rating: 4.8,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['M', 'L', 'XL'],
      colors: [
        { name: 'Camel Mustard', hex: '#d4af37' },
        { name: 'Forest Pine', hex: '#2e7d32' }
      ],
      description: 'Wide-wale cotton corduroy shell lined with ultra-plush thermal sherpa fleece. Keeps you warm while exuding rugged street sophistication.',
      tags: ['bestseller']
    },

    // --- WOMEN'S COLLECTION (8 Products) ---
    {
      id: 'sh-wom-01',
      name: 'French Riviera Silk Chiffon Floral Dress',
      category: 'women',
      type: 'Floral Dresses',
      price: 3199,
      originalPrice: 5499,
      discount: 42,
      rating: 4.9,
      reviews: 245,
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Rose Blush', hex: '#e91e63' },
        { name: 'Sunset Coral', hex: '#f43f5e' },
        { name: 'Sage Botanical', hex: '#63705a' }
      ],
      description: 'Airy silk chiffon featuring delicate botanic prints inspired by the hills of Grasse. Flattering wrap silhouette with flowing ruffles and a gentle waist cincher.',
      tags: ['trending', 'bestseller']
    },
    {
      id: 'sh-wom-02',
      name: 'Puff Sleeve Ribbed Satin Crop Top',
      category: 'women',
      type: 'Tops',
      price: 1199,
      originalPrice: 1999,
      discount: 40,
      rating: 4.7,
      reviews: 140,
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne Gold', hex: '#d4af37' },
        { name: 'Emerald Green', hex: '#2e7d32' },
        { name: 'Coral Pink', hex: '#e91e63' }
      ],
      description: 'Lustrous satin bodice with structured gathered puff sleeves and sweetheart neckline. Pairs seamlessly with tailored trousers or high-rise denim.',
      tags: ['new']
    },
    {
      id: 'sh-wom-03',
      name: 'High-Rise Sculpting Flare Denim Jeans',
      category: 'women',
      type: 'Jeans',
      price: 2599,
      originalPrice: 4199,
      discount: 38,
      rating: 4.8,
      reviews: 192,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Light Vintage Wash', hex: '#60a5fa' },
        { name: 'Classic Blue', hex: '#1e3a8a' },
        { name: 'Charcoal Black', hex: '#111827' }
      ],
      description: 'Engineered with 4-way stretch holding technology that lifts and sculpts your natural curves, flaring elegantly from below the knee.',
      tags: ['bestseller']
    },
    {
      id: 'sh-wom-04',
      name: 'Handcrafted Zari Embroidered Anarkali Kurta Set',
      category: 'women',
      type: 'Ethnic Wear',
      price: 4899,
      originalPrice: 8999,
      discount: 45,
      rating: 5.0,
      reviews: 310,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Crimson Pink', hex: '#e91e63' },
        { name: 'Royal Teal', hex: '#1e3a8a' },
        { name: 'Mustard Gold', hex: '#d4af37' }
      ],
      description: 'Pure Georgette gown featuring intricate golden zari threadwork and sequined border accents. Comes complete with churidar pants and a scalloped dupatta.',
      tags: ['trending', 'bestseller']
    },
    {
      id: 'sh-wom-05',
      name: 'Artisan Structured Vegan Leather Handbag',
      category: 'women',
      type: 'Handbags',
      price: 2799,
      originalPrice: 4599,
      discount: 39,
      rating: 4.9,
      reviews: 178,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['M'],
      colors: [
        { name: 'Blush Pink', hex: '#e91e63' },
        { name: 'Tan Camel', hex: '#d2b48c' },
        { name: 'Noir Black', hex: '#111827' }
      ],
      description: 'Cruelty-free micro-grain vegan leather equipped with gold-plated lock hardware, internal zippered organizers, and an adjustable shoulder strap.',
      tags: ['trending']
    },
    {
      id: 'sh-wom-06',
      name: 'Gilded Stiletto Ankle-Strap Evening Heels',
      category: 'women',
      type: 'Heels',
      price: 3499,
      originalPrice: 5999,
      discount: 41,
      rating: 4.8,
      reviews: 95,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Metallic Gold', hex: '#d4af37' },
        { name: 'Rose Gold', hex: '#e91e63' },
        { name: 'Midnight Black', hex: '#111827' }
      ],
      description: '3.5-inch tapered stiletto heel with cushion-cloud insole, delicate buckle strap, and a dazzling gold-mirrored finish designed for gala evenings.',
      tags: ['new']
    },
    {
      id: 'sh-wom-07',
      name: 'Boho Tiered Maxi Sundress in Pastel Peach',
      category: 'women',
      type: 'Floral Dresses',
      price: 2899,
      originalPrice: 4799,
      discount: 40,
      rating: 4.7,
      reviews: 87,
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Peach Blossom', hex: '#f43f5e' },
        { name: 'Sky Azure', hex: '#60a5fa' }
      ],
      description: 'Breathable organic muslin cotton tiered gown adorned with smocked bodice detailing and adjustable flutter shoulder ribbons.',
      tags: []
    },
    {
      id: 'sh-wom-08',
      name: 'Pure Chanderi Silk Banarasi Dupatta Kurti',
      category: 'women',
      type: 'Ethnic Wear',
      price: 3999,
      originalPrice: 6999,
      discount: 43,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Rani Pink', hex: '#e91e63' },
        { name: 'Golden Ochre', hex: '#d4af37' }
      ],
      description: 'Handloomed by master weavers in Madhya Pradesh. Accented with real silver electroplated zari borders and festive woven motifs.',
      tags: ['bestseller']
    },

    // --- KIDS' COLLECTION (8 Products) ---
    {
      id: 'sh-kid-01',
      name: 'Dino-Explorer Organic Cotton Graphic T-Shirt',
      category: 'kids',
      type: 'Boys T-Shirts',
      price: 649,
      originalPrice: 1099,
      discount: 41,
      rating: 4.8,
      reviews: 130,
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Lemon Yellow', hex: '#eab308' },
        { name: 'Ocean Blue', hex: '#1e3a8a' }
      ],
      description: 'GOTS-certified 100% organic combed cotton with chemical-free eco dyes. Features whimsical glow-in-the-dark dinosaur artwork.',
      tags: ['trending', 'bestseller']
    },
    {
      id: 'sh-kid-02',
      name: 'Princess Twirl Tulle Party Dress',
      category: 'kids',
      type: 'Girls Dresses',
      price: 1499,
      originalPrice: 2499,
      discount: 40,
      rating: 4.9,
      reviews: 165,
      image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Candy Pink', hex: '#e91e63' },
        { name: 'Snow White', hex: '#ffffff' }
      ],
      description: 'Multi-tiered soft mesh tulle with pure cotton underskirt to ensure zero irritation on sensitive skin. Accented with satin sash bow.',
      tags: ['bestseller']
    },
    {
      id: 'sh-kid-03',
      name: 'Ultra-Soft Bamboo Cotton Newborn Romper Set',
      category: 'kids',
      type: 'Baby Clothing',
      price: 899,
      originalPrice: 1599,
      discount: 44,
      rating: 5.0,
      reviews: 210,
      image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S'],
      colors: [
        { name: 'Cloud Grey', hex: '#94a3b8' },
        { name: 'Pastel Mint', hex: '#2e7d32' }
      ],
      description: 'Thermal regulating and hypoallergenic bamboo fibers with two-way hidden zipper for effortless diaper changes without undressing.',
      tags: ['trending']
    },
    {
      id: 'sh-kid-04',
      name: 'Lightweight Breathable LED Light Sneakers',
      category: 'kids',
      type: 'Kids Shoes',
      price: 1299,
      originalPrice: 2199,
      discount: 41,
      rating: 4.7,
      reviews: 142,
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Electric Navy', hex: '#1e3a8a' },
        { name: 'Pink Sparkle', hex: '#e91e63' }
      ],
      description: 'Non-slip shock absorbing EVA soles with motion-activated waterproof colorful LEDs and secure hook-and-loop velcro closures.',
      tags: ['new']
    },
    {
      id: 'sh-kid-05',
      name: 'Cozy Teddy Fleece Hooded Winter Jacket',
      category: 'kids',
      type: 'Kids Jackets',
      price: 1799,
      originalPrice: 2999,
      discount: 40,
      rating: 4.9,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Teddy Brown', hex: '#78350f' },
        { name: 'Powder Blue', hex: '#60a5fa' }
      ],
      description: 'Double-sided sherpa fleece hood with cute bear ears and windproof cuffs. Keeps children delightfully warm and snug.',
      tags: []
    },
    {
      id: 'sh-kid-06',
      name: 'Mini Adventure Polarized Sunglasses & Hat Set',
      category: 'kids',
      type: 'Accessories',
      price: 599,
      originalPrice: 999,
      discount: 40,
      rating: 4.6,
      reviews: 85,
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['M'],
      colors: [
        { name: 'Pastel Pink', hex: '#e91e63' },
        { name: 'Marine Blue', hex: '#1e3a8a' }
      ],
      description: 'Flexible unbreakable silicone frames with 100% UV400 polarized lenses paired with a wide-brim breathable cotton bucket hat.',
      tags: ['new']
    },
    {
      id: 'sh-kid-07',
      name: 'Playground Denim Dungarees with Striped Tee',
      category: 'kids',
      type: 'Baby Clothing',
      price: 1399,
      originalPrice: 2299,
      discount: 39,
      rating: 4.8,
      reviews: 74,
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['XS', 'S', 'M'],
      colors: [
        { name: 'Classic Blue', hex: '#1e3a8a' }
      ],
      description: 'Durable stretch denim overalls featuring adjustable shoulder straps, knee patches for playtime, and a matching cotton inner t-shirt.',
      tags: []
    },
    {
      id: 'sh-kid-08',
      name: 'Festive Silk Kurta Pajama with Nehru Jacket',
      category: 'kids',
      type: 'Ethnic Wear',
      price: 1999,
      originalPrice: 3499,
      discount: 43,
      rating: 4.9,
      reviews: 115,
      image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Royal Blue', hex: '#1e3a8a' },
        { name: 'Marigold Yellow', hex: '#d4af37' }
      ],
      description: 'Art silk boys festive ensemble with brocade jacquard waistcoat and comfortable drawstring pyjama pants.',
      tags: ['trending']
    }
  ];

  /* ==========================================================================
     2. GLOBAL STATE & LOCAL STORAGE MANAGERS
     ========================================================================== */
  const StorageKey = {
    CART: 'stylehub_cart',
    WISHLIST: 'stylehub_wishlist',
    USERS: 'stylehub_users',
    CURRENT_USER: 'stylehub_current_user',
    ORDERS: 'stylehub_orders',
    ADDRESSES: 'stylehub_addresses'
  };

  // Seed default demo user if not present
  if (!localStorage.getItem(StorageKey.USERS)) {
    const demoUser = {
      id: 'usr-001',
      name: 'Yashwanth J',
      email: 'yashwanth@example.com',
      password: 'password123',
      phone: '9876543210',
      city: 'Bengaluru'
    };
    localStorage.setItem(StorageKey.USERS, JSON.stringify([demoUser]));
  }

  // Seed default orders if not present
  if (!localStorage.getItem(StorageKey.ORDERS)) {
    const initialOrders = [
      {
        orderId: 'SH-2026-10492',
        date: '25 Nov 2026',
        items: [
          {
            name: 'Tailored Italian Linen Casual Shirt',
            price: 1899,
            quantity: 1,
            size: 'M',
            color: 'Sky Blue',
            image: PRODUCTS[0].image
          }
        ],
        subtotal: 1899,
        discount: 380,
        shipping: 0,
        total: 1519,
        paymentMethod: 'UPI Demo',
        status: 'In Transit',
        address: 'Flat 402, High-Fashion Residency, MG Road, Bengaluru, Karnataka - 560001'
      }
    ];
    localStorage.setItem(StorageKey.ORDERS, JSON.stringify(initialOrders));
  }

  // Seed saved addresses if empty
  if (!localStorage.getItem(StorageKey.ADDRESSES)) {
    const defaultAddresses = [
      {
        id: 'addr-01',
        title: 'Primary Residence',
        name: 'Yashwanth J',
        phone: '9876543210',
        line: 'Flat 402, High-Fashion Residency, MG Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560001',
        isDefault: true
      }
    ];
    localStorage.setItem(StorageKey.ADDRESSES, JSON.stringify(defaultAddresses));
  }

  // App Runtime State
  const AppState = {
    cart: JSON.parse(localStorage.getItem(StorageKey.CART)) || [],
    wishlist: JSON.parse(localStorage.getItem(StorageKey.WISHLIST)) || ['sh-men-01', 'sh-wom-04'],
    currentUser: JSON.parse(localStorage.getItem(StorageKey.CURRENT_USER)) || null,
    orders: JSON.parse(localStorage.getItem(StorageKey.ORDERS)) || [],
    addresses: JSON.parse(localStorage.getItem(StorageKey.ADDRESSES)) || [],
    appliedCoupon: null, // { code: 'DAS20', discountPercent: 20, fixed: 0 }
    
    // Catalog Filtering State
    filter: {
      category: 'all',
      type: null,
      maxPrice: 10000,
      size: 'all',
      color: 'all',
      trendingOnly: false,
      bestSellersOnly: false,
      newOnly: false,
      sortBy: 'featured',
      searchQuery: ''
    },

    // Active single product detail view selection
    detailSelection: {
      product: null,
      selectedSize: null,
      selectedColor: null,
      quantity: 1
    }
  };

  /* ==========================================================================
     3. DOM ELEMENTS CACHE
     ========================================================================== */
  const el = {
    // Nav & Header
    mainHeader: document.getElementById('mainHeader'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    mobileDrawerOverlay: document.getElementById('mobileDrawerOverlay'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    searchDropdown: document.getElementById('searchDropdown'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    mobileSearchBtn: document.getElementById('mobileSearchBtn'),
    userNavName: document.getElementById('userNavName'),
    accountMenu: document.getElementById('accountMenu'),
    wishlistCount: document.getElementById('wishlistCount'),
    cartCount: document.getElementById('cartCount'),
    cartNavTotal: document.getElementById('cartNavTotal'),
    cartTriggerBtn: document.getElementById('cartTriggerBtn'),
    mobileBottomWishlistCount: document.getElementById('mobileBottomWishlistCount'),
    mobileBottomCartCount: document.getElementById('mobileBottomCartCount'),
    scrollTopBtn: document.getElementById('scrollTopBtn'),
    toastContainer: document.getElementById('toastContainer'),

    // Views
    views: document.querySelectorAll('.page-view'),

    // Home Section Grids
    trendingProductsGrid: document.getElementById('trendingProductsGrid'),
    newArrivalsGrid: document.getElementById('newArrivalsGrid'),
    bestSellersGrid: document.getElementById('bestSellersGrid'),
    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),

    // Shop Catalog View
    shopSidebar: document.getElementById('shopSidebar'),
    openMobileFilterBtn: document.getElementById('openMobileFilterBtn'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    priceRangeInput: document.getElementById('priceRangeInput'),
    priceIndicator: document.getElementById('priceIndicator'),
    sizeFilterChips: document.getElementById('sizeFilterChips'),
    colorFilterDots: document.getElementById('colorFilterDots'),
    filterTrendingOnly: document.getElementById('filterTrendingOnly'),
    filterBestSellersOnly: document.getElementById('filterBestSellersOnly'),
    filterNewOnly: document.getElementById('filterNewOnly'),
    sortBySelect: document.getElementById('sortBySelect'),
    resultsCount: document.getElementById('resultsCount'),
    catalogProductsGrid: document.getElementById('catalogProductsGrid'),
    catalogEmptyState: document.getElementById('catalogEmptyState'),
    resetCatalogSearchBtn: document.getElementById('resetCatalogSearchBtn'),
    activeFilterPills: document.getElementById('activeFilterPills'),
    shopCatalogTitle: document.getElementById('shopCatalogTitle'),
    shopCatalogDesc: document.getElementById('shopCatalogDesc'),
    shopBreadcrumbCurrent: document.getElementById('shopBreadcrumbCurrent'),

    // Product Detail
    detailMainImage: document.getElementById('detailMainImage'),
    detailDiscountBadge: document.getElementById('detailDiscountBadge'),
    detailWishlistBtn: document.getElementById('detailWishlistBtn'),
    detailThumbnails: document.getElementById('detailThumbnails'),
    detailCategoryBadge: document.getElementById('detailCategoryBadge'),
    detailSku: document.getElementById('detailSku'),
    detailTitle: document.getElementById('detailTitle'),
    detailStars: document.getElementById('detailStars'),
    detailScore: document.getElementById('detailScore'),
    detailReviewsCount: document.getElementById('detailReviewsCount'),
    detailPrice: document.getElementById('detailPrice'),
    detailOriginalPrice: document.getElementById('detailOriginalPrice'),
    detailSavings: document.getElementById('detailSavings'),
    detailDescription: document.getElementById('detailDescription'),
    selectedColorLabel: document.getElementById('selectedColorLabel'),
    detailColorOptions: document.getElementById('detailColorOptions'),
    selectedSizeLabel: document.getElementById('selectedSizeLabel'),
    detailSizeOptions: document.getElementById('detailSizeOptions'),
    detailQtyMinus: document.getElementById('detailQtyMinus'),
    detailQtyPlus: document.getElementById('detailQtyPlus'),
    detailQtyInput: document.getElementById('detailQtyInput'),
    detailAddToCartBtn: document.getElementById('detailAddToCartBtn'),
    detailBuyNowBtn: document.getElementById('detailBuyNowBtn'),
    relatedProductsGrid: document.getElementById('relatedProductsGrid'),
    openSizeGuideBtn: document.getElementById('openSizeGuideBtn'),

    // Mini Cart Drawer
    cartDrawer: document.getElementById('cartDrawer'),
    cartDrawerOverlay: document.getElementById('cartDrawerOverlay'),
    closeCartDrawerBtn: document.getElementById('closeCartDrawerBtn'),
    drawerCartItems: document.getElementById('drawerCartItems'),
    drawerItemCount: document.getElementById('drawerItemCount'),
    drawerSubtotalPrice: document.getElementById('drawerSubtotalPrice'),
    shippingProgressBar: document.getElementById('shippingProgressBar'),
    freeShippingMsg: document.getElementById('freeShippingMsg'),

    // Full Cart Page
    cartPageItemsList: document.getElementById('cartPageItemsList'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    cartCouponInput: document.getElementById('cartCouponInput'),
    applyCouponBtn: document.getElementById('applyCouponBtn'),
    appliedCouponPill: document.getElementById('appliedCouponPill'),
    appliedCouponName: document.getElementById('appliedCouponName'),
    couponDiscountRate: document.getElementById('couponDiscountRate'),
    removeCouponBtn: document.getElementById('removeCouponBtn'),
    cartSubtotalText: document.getElementById('cartSubtotalText'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscountText: document.getElementById('cartDiscountText'),
    cartShippingText: document.getElementById('cartShippingText'),
    cartFinalTotalText: document.getElementById('cartFinalTotalText'),
    proceedToCheckoutBtn: document.getElementById('proceedToCheckoutBtn'),

    // Checkout View
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutName: document.getElementById('checkoutName'),
    checkoutEmail: document.getElementById('checkoutEmail'),
    checkoutPhone: document.getElementById('checkoutPhone'),
    checkoutPincode: document.getElementById('checkoutPincode'),
    checkoutAddress: document.getElementById('checkoutAddress'),
    checkoutCity: document.getElementById('checkoutCity'),
    checkoutState: document.getElementById('checkoutState'),
    checkoutItemsPreview: document.getElementById('checkoutItemsPreview'),
    checkoutCouponInput: document.getElementById('checkoutCouponInput'),
    checkoutApplyCouponBtn: document.getElementById('checkoutApplyCouponBtn'),
    checkoutSubtotalText: document.getElementById('checkoutSubtotalText'),
    checkoutDiscountRow: document.getElementById('checkoutDiscountRow'),
    checkoutDiscountText: document.getElementById('checkoutDiscountText'),
    checkoutFinalTotalText: document.getElementById('checkoutFinalTotalText'),

    // Order Success
    successOrderId: document.getElementById('successOrderId'),
    successOrderDate: document.getElementById('successOrderDate'),
    successCustomerDetails: document.getElementById('successCustomerDetails'),
    successItemsTable: document.getElementById('successItemsTable'),
    successTotals: document.getElementById('successTotals'),

    // Auth View
    tabLoginBtn: document.getElementById('tabLoginBtn'),
    tabRegisterBtn: document.getElementById('tabRegisterBtn'),
    formLogin: document.getElementById('formLogin'),
    formRegister: document.getElementById('formRegister'),
    quickDemoFillBtn: document.getElementById('quickDemoFillBtn'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    toggleLoginPass: document.getElementById('toggleLoginPass'),
    regName: document.getElementById('regName'),
    regEmail: document.getElementById('regEmail'),
    regPhone: document.getElementById('regPhone'),
    regPassword: document.getElementById('regPassword'),
    regConfirmPassword: document.getElementById('regConfirmPassword'),
    toggleRegPass: document.getElementById('toggleRegPass'),

    // Account View
    accountDisplayName: document.getElementById('accountDisplayName'),
    accountDisplayEmail: document.getElementById('accountDisplayEmail'),
    accountAvatar: document.getElementById('accountAvatar'),
    accountLogoutBtn: document.getElementById('accountLogoutBtn'),
    ordersListContainer: document.getElementById('ordersListContainer'),
    savedAddressesGrid: document.getElementById('savedAddressesGrid'),
    accountWishlistGrid: document.getElementById('accountWishlistGrid'),
    profileUpdateForm: document.getElementById('profileUpdateForm'),
    profileName: document.getElementById('profileName'),
    profileEmail: document.getElementById('profileEmail'),
    profilePhone: document.getElementById('profilePhone'),
    profileCity: document.getElementById('profileCity'),

    // Wishlist Standalone View
    wishlistProductsGrid: document.getElementById('wishlistProductsGrid'),
    wishlistEmptyState: document.getElementById('wishlistEmptyState'),
    wishlistCountLabel: document.getElementById('wishlistCountLabel'),
    moveAllWishlistToCartBtn: document.getElementById('moveAllWishlistToCartBtn'),

    // Contact Form
    contactForm: document.getElementById('contactForm'),
    contactName: document.getElementById('contactName'),
    contactEmail: document.getElementById('contactEmail'),
    contactSubject: document.getElementById('contactSubject'),
    contactMessage: document.getElementById('contactMessage'),

    // Modals
    quickViewModal: document.getElementById('quickViewModal'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    quickViewContent: document.getElementById('quickViewContent'),
    sizeGuideModal: document.getElementById('sizeGuideModal'),
    closeSizeGuideBtn: document.getElementById('closeSizeGuideBtn')
  };

  /* ==========================================================================
     4. UTILITY HELPERS
     ========================================================================== */
  function formatINR(number) {
    return '₹' + Number(number).toLocaleString('en-IN');
  }

  function showToast(message, type = 'pink', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'fa-solid fa-circle-check';
    if (type === 'danger') icon = 'fa-solid fa-triangle-exclamation';
    if (type === 'gold') icon = 'fa-solid fa-crown';

    toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  function saveCart() {
    localStorage.setItem(StorageKey.CART, JSON.stringify(AppState.cart));
    updateCartBadges();
    renderMiniCartDrawer();
  }

  function saveWishlist() {
    localStorage.setItem(StorageKey.WISHLIST, JSON.stringify(AppState.wishlist));
    updateWishlistBadges();
  }

  function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < fullStars; i++) {
      html += '<i class="fa-solid fa-star"></i>';
    }
    if (hasHalf) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    const emptyCount = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < emptyCount; i++) {
      html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
  }

  /* ==========================================================================
     5. ROUTER & NAVIGATION CONTROLLER
     ========================================================================== */
  function navigateTo(hash, updateHistory = true) {
    if (!hash || hash === '#' || hash === '') hash = '#home';

    // Parse subroutes like #product/sh-men-01
    const parts = hash.replace(/^#/, '').split('/');
    const mainRoute = parts[0];
    const param = parts[1];

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close any opened drawers/modals
    closeAllModalsAndDrawers();

    // Map route to view ID
    let targetViewId = 'view-home';
    let activeNavLink = 'home';

    if (mainRoute === 'home') {
      targetViewId = 'view-home';
      activeNavLink = 'home';
    } else if (mainRoute === 'shop') {
      targetViewId = 'view-shop';
      activeNavLink = 'shop';
      renderCatalog();
    } else if (mainRoute === 'men') {
      targetViewId = 'view-shop';
      activeNavLink = 'men';
      setCategoryFilter('men');
    } else if (mainRoute === 'women') {
      targetViewId = 'view-shop';
      activeNavLink = 'women';
      setCategoryFilter('women');
    } else if (mainRoute === 'kids') {
      targetViewId = 'view-shop';
      activeNavLink = 'kids';
      setCategoryFilter('kids');
    } else if (mainRoute === 'product') {
      targetViewId = 'view-product-detail';
      activeNavLink = 'shop';
      const prod = PRODUCTS.find(p => p.id === param) || PRODUCTS[0];
      setupProductDetail(prod);
    } else if (mainRoute === 'cart') {
      targetViewId = 'view-cart';
      activeNavLink = 'cart';
      renderCartPage();
    } else if (mainRoute === 'checkout') {
      targetViewId = 'view-checkout';
      activeNavLink = 'cart';
      setupCheckoutView();
    } else if (mainRoute === 'order-success') {
      targetViewId = 'view-order-success';
      activeNavLink = 'cart';
    } else if (mainRoute === 'auth' || mainRoute === 'login') {
      targetViewId = 'view-auth';
      activeNavLink = 'account';
    } else if (mainRoute === 'account') {
      if (!AppState.currentUser) {
        showToast('Please sign in or use one-click demo login to view your account.', 'gold');
        targetViewId = 'view-auth';
        activeNavLink = 'account';
      } else {
        targetViewId = 'view-account';
        activeNavLink = 'account';
        renderAccountDashboard();
      }
    } else if (mainRoute === 'wishlist') {
      targetViewId = 'view-wishlist';
      activeNavLink = 'wishlist';
      renderWishlistPage();
    } else if (mainRoute === 'about') {
      targetViewId = 'view-about';
      activeNavLink = 'about';
    } else if (mainRoute === 'contact') {
      targetViewId = 'view-contact';
      activeNavLink = 'contact';
    }

    // Toggle active view in DOM
    el.views.forEach(v => {
      if (v.id === targetViewId) {
        v.classList.add('active');
      } else {
        v.classList.remove('active');
      }
    });

    // Update Desktop Nav Active Links
    document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
      const page = link.getAttribute('data-page');
      if (page === activeNavLink) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Mobile Bottom Nav Active Links
    document.querySelectorAll('.bottom-nav-item').forEach(link => {
      const page = link.getAttribute('data-bottom-page');
      if (page === activeNavLink) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    if (updateHistory && window.location.hash !== hash) {
      window.location.hash = hash;
    }
  }

  function closeAllModalsAndDrawers() {
    el.mobileDrawer.classList.remove('active');
    el.mobileDrawerOverlay.classList.remove('active');
    el.cartDrawer.classList.remove('active');
    el.cartDrawerOverlay.classList.remove('active');
    el.quickViewModal.classList.remove('active');
    el.sizeGuideModal.classList.remove('active');
    el.searchDropdown.style.display = 'none';
  }

  /* ==========================================================================
     6. PRODUCT CARD BUILDER COMPONENT
     ========================================================================== */
  function createProductCardHTML(product) {
    const isWishlisted = AppState.wishlist.includes(product.id);
    const savings = product.originalPrice - product.price;

    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-card-thumb" onclick="window.StyleHub.viewProduct('${product.id}')">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          
          <div class="card-badges">
            <span class="badge-discount">${product.discount}% OFF</span>
            ${product.tags.includes('trending') ? '<span class="badge-curation">TRENDING</span>' : ''}
            ${product.tags.includes('bestseller') ? '<span class="badge-curation">BEST SELLER</span>' : ''}
          </div>

          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                  onclick="event.stopPropagation(); window.StyleHub.toggleWishlist('${product.id}')" 
                  title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>

          <div class="card-quick-actions" onclick="event.stopPropagation()">
            <button class="btn-card-quickview" onclick="window.StyleHub.openQuickView('${product.id}')">
              <i class="fa-regular fa-eye"></i> Quick View
            </button>
          </div>
        </div>

        <div class="product-card-body">
          <div class="card-cat-rating">
            <span class="card-category">${product.category}'s ${product.type}</span>
            <span class="card-rating"><i class="fa-solid fa-star"></i> ${product.rating}</span>
          </div>

          <h3 class="product-card-title" onclick="window.StyleHub.viewProduct('${product.id}')" title="${product.name}">
            ${product.name}
          </h3>

          <div class="card-colors-swatch">
            ${product.colors.map(c => `<span class="swatch-circle" style="background-color: ${c.hex};" title="${c.name}"></span>`).join('')}
            <span class="swatch-count">+${product.colors.length}</span>
          </div>

          <div class="card-price-row">
            <span class="current-price">${formatINR(product.price)}</span>
            <span class="original-price">${formatINR(product.originalPrice)}</span>
            <span class="discount-tag">Save ${formatINR(savings)}</span>
          </div>

          <button class="btn-card-add" onclick="window.StyleHub.quickAddToCart('${product.id}')">
            <i class="fa-solid fa-bag-shopping"></i> Add to Bag
          </button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     7. HOME PAGE SECTIONS RENDERING
     ========================================================================== */
  function renderHomeSections() {
    // Trending Styles (4 items)
    const trending = PRODUCTS.filter(p => p.tags.includes('trending')).slice(0, 4);
    if (el.trendingProductsGrid) {
      el.trendingProductsGrid.innerHTML = trending.map(createProductCardHTML).join('');
    }

    // New Arrivals (4 items)
    const newItems = PRODUCTS.filter(p => p.tags.includes('new') || p.tags.includes('bestseller')).slice(0, 4);
    if (el.newArrivalsGrid) {
      el.newArrivalsGrid.innerHTML = newItems.map(createProductCardHTML).join('');
    }

    // Best Sellers (4 items)
    const bestSellers = PRODUCTS.filter(p => p.tags.includes('bestseller')).slice(0, 4);
    if (el.bestSellersGrid) {
      el.bestSellersGrid.innerHTML = bestSellers.map(createProductCardHTML).join('');
    }
  }

  // Promotional Countdown Timer Simulation
  function startCountdownTimer() {
    const daysEl = document.getElementById('timerDays');
    const hoursEl = document.getElementById('timerHours');
    const minsEl = document.getElementById('timerMins');
    const secsEl = document.getElementById('timerSecs');
    if (!daysEl) return;

    let totalSeconds = 2 * 24 * 3600 + 18 * 3600 + 45 * 60 + 20;
    setInterval(() => {
      if (totalSeconds <= 0) totalSeconds = 3 * 24 * 3600;
      totalSeconds--;

      const d = Math.floor(totalSeconds / (3600 * 24));
      const h = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = Math.floor(totalSeconds % 60);

      daysEl.textContent = String(d).padStart(2, '0');
      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    }, 1000);
  }

  /* ==========================================================================
     8. CATALOG & FILTERING ENGINE
     ========================================================================== */
  function setCategoryFilter(category) {
    AppState.filter.category = category;
    AppState.filter.type = null;

    // Update Radio in sidebar
    const radio = document.querySelector(`input[name="categoryFilter"][value="${category}"]`);
    if (radio) radio.checked = true;

    // Update titles
    if (category === 'men') {
      el.shopCatalogTitle.textContent = "Men's Luxury Collection";
      el.shopCatalogDesc.textContent = "Bespoke Italian linen shirts, tailoring trousers, selvedge denim & outerwear.";
      el.shopBreadcrumbCurrent.textContent = "Men";
    } else if (category === 'women') {
      el.shopCatalogTitle.textContent = "Women's Couture & Western";
      el.shopCatalogDesc.textContent = "Silk chiffon dresses, sculpted denim, artisan anarkalis & stiletto heels.";
      el.shopBreadcrumbCurrent.textContent = "Women";
    } else if (category === 'kids') {
      el.shopCatalogTitle.textContent = "Kids' Whimsical Apparel";
      el.shopCatalogDesc.textContent = "Organic bamboo rompers, twirl party gowns, breathable tees & shoes.";
      el.shopBreadcrumbCurrent.textContent = "Kids";
    } else {
      el.shopCatalogTitle.textContent = "All Collections";
      el.shopCatalogDesc.textContent = "Browse all 24+ designer garments crafted for discerning tastemakers.";
      el.shopBreadcrumbCurrent.textContent = "Catalog";
    }

    renderCatalog();
  }

  function renderCatalog() {
    let list = [...PRODUCTS];

    // Filter: Category
    if (AppState.filter.category !== 'all') {
      list = list.filter(p => p.category === AppState.filter.category);
    }

    // Filter: Subcategory / Type
    if (AppState.filter.type) {
      list = list.filter(p => p.type.toLowerCase() === AppState.filter.type.toLowerCase());
    }

    // Filter: Price
    list = list.filter(p => p.price <= AppState.filter.maxPrice);

    // Filter: Size
    if (AppState.filter.size !== 'all') {
      list = list.filter(p => p.sizes.includes(AppState.filter.size));
    }

    // Filter: Color
    if (AppState.filter.color !== 'all') {
      const colorQuery = AppState.filter.color.toLowerCase();
      list = list.filter(p => p.colors.some(c => c.name.toLowerCase().includes(colorQuery)));
    }

    // Filter: Quick Tags
    if (AppState.filter.trendingOnly) {
      list = list.filter(p => p.tags.includes('trending'));
    }
    if (AppState.filter.bestSellersOnly) {
      list = list.filter(p => p.tags.includes('bestseller'));
    }
    if (AppState.filter.newOnly) {
      list = list.filter(p => p.tags.includes('new'));
    }

    // Filter: Search Keyword
    if (AppState.filter.searchQuery.trim()) {
      const q = AppState.filter.searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    const sort = AppState.filter.sortBy;
    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'discount') {
      list.sort((a, b) => b.discount - a.discount);
    } else if (sort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Update Counts & Pills
    el.resultsCount.innerHTML = `Showing <strong>${list.length}</strong> luxurious styles`;
    renderActiveFilterPills();

    // Render Grid
    if (list.length === 0) {
      el.catalogProductsGrid.innerHTML = '';
      el.catalogEmptyState.style.display = 'block';
    } else {
      el.catalogEmptyState.style.display = 'none';
      el.catalogProductsGrid.innerHTML = list.map(createProductCardHTML).join('');
    }
  }

  function renderActiveFilterPills() {
    let pillsHTML = '';

    if (AppState.filter.category !== 'all') {
      pillsHTML += `<span class="active-pill">Dept: ${AppState.filter.category.toUpperCase()} <button onclick="window.StyleHub.resetFilter('category')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }
    if (AppState.filter.type) {
      pillsHTML += `<span class="active-pill">Type: ${AppState.filter.type} <button onclick="window.StyleHub.resetFilter('type')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }
    if (AppState.filter.maxPrice < 10000) {
      pillsHTML += `<span class="active-pill">Max ${formatINR(AppState.filter.maxPrice)} <button onclick="window.StyleHub.resetFilter('price')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }
    if (AppState.filter.size !== 'all') {
      pillsHTML += `<span class="active-pill">Size: ${AppState.filter.size} <button onclick="window.StyleHub.resetFilter('size')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }
    if (AppState.filter.color !== 'all') {
      pillsHTML += `<span class="active-pill">Color: ${AppState.filter.color} <button onclick="window.StyleHub.resetFilter('color')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }
    if (AppState.filter.searchQuery) {
      pillsHTML += `<span class="active-pill">Keyword: "${AppState.filter.searchQuery}" <button onclick="window.StyleHub.resetFilter('search')"><i class="fa-solid fa-xmark"></i></button></span>`;
    }

    el.activeFilterPills.innerHTML = pillsHTML;
  }

  function resetAllFilters() {
    AppState.filter.category = 'all';
    AppState.filter.type = null;
    AppState.filter.maxPrice = 10000;
    AppState.filter.size = 'all';
    AppState.filter.color = 'all';
    AppState.filter.trendingOnly = false;
    AppState.filter.bestSellersOnly = false;
    AppState.filter.newOnly = false;
    AppState.filter.sortBy = 'featured';
    AppState.filter.searchQuery = '';

    // Reset Form Controls
    document.querySelector('input[name="categoryFilter"][value="all"]').checked = true;
    el.priceRangeInput.value = 10000;
    el.priceIndicator.textContent = '₹10,000';
    document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.size-chip[data-size="all"]').classList.add('active');
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    document.querySelector('.color-dot[data-color="all"]').classList.add('active');
    el.filterTrendingOnly.checked = false;
    el.filterBestSellersOnly.checked = false;
    el.filterNewOnly.checked = false;
    el.sortBySelect.value = 'featured';
    el.searchInput.value = '';
    el.clearSearchBtn.style.display = 'none';

    setCategoryFilter('all');
  }

  /* ==========================================================================
     9. PRODUCT DETAIL VIEW CONTROLLER
     ========================================================================== */
  function setupProductDetail(product) {
    AppState.detailSelection.product = product;
    AppState.detailSelection.selectedSize = product.sizes[0] || 'M';
    AppState.detailSelection.selectedColor = product.colors[0]?.name || 'Default';
    AppState.detailSelection.quantity = 1;

    // Breadcrumb
    document.getElementById('detailBreadcrumbCategory').textContent = product.category.toUpperCase();
    document.getElementById('detailBreadcrumbName').textContent = product.name;

    // Main Image & Discount
    el.detailMainImage.src = product.image;
    el.detailDiscountBadge.textContent = `${product.discount}% OFF`;

    // Wishlist Button state
    const isWishlisted = AppState.wishlist.includes(product.id);
    el.detailWishlistBtn.className = `wishlist-float-btn ${isWishlisted ? 'active' : ''}`;
    el.detailWishlistBtn.innerHTML = `<i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    el.detailWishlistBtn.onclick = () => window.StyleHub.toggleWishlist(product.id);

    // Gallery Thumbnails
    el.detailThumbnails.innerHTML = product.gallery.map((imgUrl, idx) => `
      <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="window.StyleHub.switchDetailImage('${imgUrl}', this)">
        <img src="${imgUrl}" alt="${product.name} thumbnail">
      </div>
    `).join('');

    // Info
    el.detailCategoryBadge.textContent = `${product.category.toUpperCase()}'S ${product.type.toUpperCase()}`;
    el.detailSku.textContent = `SKU: ${product.id.toUpperCase()}`;
    el.detailTitle.textContent = product.name;
    el.detailStars.innerHTML = renderStars(product.rating);
    el.detailScore.textContent = product.rating;
    el.detailReviewsCount.textContent = `(${product.reviews} verified reviews)`;

    // Pricing
    el.detailPrice.textContent = formatINR(product.price);
    el.detailOriginalPrice.textContent = formatINR(product.originalPrice);
    const savings = product.originalPrice - product.price;
    el.detailSavings.textContent = `You Save: ${formatINR(savings)} (${product.discount}%)`;

    // Description
    el.detailDescription.textContent = product.description;

    // Colors
    el.selectedColorLabel.textContent = AppState.detailSelection.selectedColor;
    el.detailColorOptions.innerHTML = product.colors.map((c, idx) => `
      <button class="detail-color-chip ${idx === 0 ? 'active' : ''}" 
              onclick="window.StyleHub.selectDetailColor('${c.name}', this)">
        <span class="swatch-circle" style="background-color: ${c.hex};"></span>
        <span>${c.name}</span>
      </button>
    `).join('');

    // Sizes
    el.selectedSizeLabel.textContent = AppState.detailSelection.selectedSize;
    el.detailSizeOptions.innerHTML = product.sizes.map((s, idx) => `
      <button class="detail-size-chip ${idx === 0 ? 'active' : ''}" 
              onclick="window.StyleHub.selectDetailSize('${s}', this)">
        ${s}
      </button>
    `).join('');

    // Quantity reset
    el.detailQtyInput.value = 1;

    // Related Products (same category, different items)
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    el.relatedProductsGrid.innerHTML = related.map(createProductCardHTML).join('');
  }

  /* ==========================================================================
     10. SHOPPING CART ENGINE (MINI DRAWER & FULL PAGE)
     ========================================================================== */
  function addToCart(product, size, color, quantity = 1) {
    const existingIndex = AppState.cart.findIndex(
      item => item.productId === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      AppState.cart[existingIndex].quantity += quantity;
    } else {
      AppState.cart.push({
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        size: size,
        color: color,
        quantity: quantity
      });
    }

    saveCart();
    showToast(`Added "${product.name}" (${size}, ${color}) to your shopping bag!`, 'pink');
    openMiniCartDrawer();
  }

  function removeFromCart(cartItemId) {
    AppState.cart = AppState.cart.filter(item => item.id !== cartItemId);
    saveCart();
    renderCartPage();
    showToast('Garment removed from bag', 'danger');
  }

  function updateCartQuantity(cartItemId, delta) {
    const item = AppState.cart.find(it => it.id === cartItemId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    saveCart();
    renderCartPage();
  }

  function clearCart() {
    if (AppState.cart.length === 0) return;
    if (confirm('Are you sure you want to remove all garments from your bag?')) {
      AppState.cart = [];
      saveCart();
      renderCartPage();
      showToast('Shopping bag cleared', 'danger');
    }
  }

  function calculateCartTotals() {
    const subtotal = AppState.cart.reduce((acc, it) => acc + it.price * it.quantity, 0);
    let discount = 0;

    if (AppState.appliedCoupon) {
      if (AppState.appliedCoupon.discountPercent) {
        discount = Math.round((subtotal * AppState.appliedCoupon.discountPercent) / 100);
      } else if (AppState.appliedCoupon.fixed) {
        discount = Math.min(subtotal, AppState.appliedCoupon.fixed);
      }
    }

    // Free delivery if subtotal > 999 or cart is empty
    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
    const finalTotal = Math.max(0, subtotal - discount + shipping);

    return { subtotal, discount, shipping, finalTotal };
  }

  function updateCartBadges() {
    const count = AppState.cart.reduce((acc, it) => acc + it.quantity, 0);
    const { subtotal } = calculateCartTotals();

    el.cartCount.textContent = count;
    el.drawerItemCount.textContent = count;
    el.cartNavTotal.textContent = formatINR(subtotal);
    if (el.mobileBottomCartCount) el.mobileBottomCartCount.textContent = count;
  }

  function renderMiniCartDrawer() {
    const { subtotal } = calculateCartTotals();
    el.drawerSubtotalPrice.textContent = formatINR(subtotal);

    // Shipping progress
    const freeShippingTarget = 999;
    const progressPercent = Math.min(100, Math.round((subtotal / freeShippingTarget) * 100));
    el.shippingProgressBar.style.width = `${progressPercent}%`;

    if (subtotal >= freeShippingTarget) {
      el.freeShippingMsg.innerHTML = '🎉 You have unlocked <strong>FREE Express Shipping</strong>!';
    } else {
      const remaining = freeShippingTarget - subtotal;
      el.freeShippingMsg.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for <strong>FREE Express Shipping</strong>!`;
    }

    if (AppState.cart.length === 0) {
      el.drawerCartItems.innerHTML = `
        <div class="text-center" style="padding: 60px 20px;">
          <div class="empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
          <h4>Your bag is empty</h4>
          <p class="text-muted">Explore our curated collections to add pieces.</p>
          <a href="#shop" class="btn btn-primary btn-sm mt-3" onclick="window.StyleHub.closeMiniCartDrawer()">Shop Now</a>
        </div>
      `;
      return;
    }

    el.drawerCartItems.innerHTML = AppState.cart.map(item => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="drawer-item-details">
          <h4>${item.name}</h4>
          <div class="drawer-item-meta">Size: <strong>${item.size}</strong> | Color: <strong>${item.color}</strong></div>
          <div class="drawer-item-bottom">
            <span class="drawer-item-price">${formatINR(item.price * item.quantity)}</span>
            <div class="drawer-qty-pill">
              <button onclick="window.StyleHub.updateQuantity('${item.id}', -1)">-</button>
              <span>${item.quantity}</span>
              <button onclick="window.StyleHub.updateQuantity('${item.id}', 1)">+</button>
            </div>
          </div>
        </div>
        <button class="btn-remove-item" onclick="window.StyleHub.removeFromCart('${item.id}')" title="Remove">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `).join('');
  }

  function openMiniCartDrawer() {
    renderMiniCartDrawer();
    el.cartDrawer.classList.add('active');
    el.cartDrawerOverlay.classList.add('active');
  }

  function closeMiniCartDrawer() {
    el.cartDrawer.classList.remove('active');
    el.cartDrawerOverlay.classList.remove('active');
  }

  function renderCartPage() {
    const { subtotal, discount, shipping, finalTotal } = calculateCartTotals();

    el.cartSubtotalText.textContent = formatINR(subtotal);
    el.cartFinalTotalText.textContent = formatINR(finalTotal);
    el.cartShippingText.textContent = shipping === 0 ? 'FREE' : formatINR(shipping);

    if (discount > 0) {
      el.cartDiscountRow.style.display = 'flex';
      el.cartDiscountText.textContent = `-${formatINR(discount)}`;
    } else {
      el.cartDiscountRow.style.display = 'none';
    }

    if (AppState.cart.length === 0) {
      el.cartPageItemsList.innerHTML = `
        <div class="text-center" style="padding: 70px 20px;">
          <div class="empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
          <h3>Your shopping bag is presently empty</h3>
          <p class="text-muted">Indulge in fine apparel crafted for men, women, and children.</p>
          <a href="#shop" class="btn btn-primary mt-3"><i class="fa-solid fa-sparkles"></i> Explore Catalog</a>
        </div>
      `;
      return;
    }

    el.cartPageItemsList.innerHTML = AppState.cart.map(item => `
      <div class="cart-item-row">
        <div>
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="cart-item-meta">Size: ${item.size} | Color: ${item.color}</span>
        </div>
        <div class="cart-item-price">
          ${formatINR(item.price)}
        </div>
        <div>
          <div class="quantity-controller">
            <button type="button" class="qty-btn" onclick="window.StyleHub.updateQuantity('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
            <input type="number" value="${item.quantity}" readonly>
            <button type="button" class="qty-btn" onclick="window.StyleHub.updateQuantity('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <div class="cart-item-subtotal">
          ${formatINR(item.price * item.quantity)}
        </div>
        <div>
          <button class="btn-remove-item" onclick="window.StyleHub.removeFromCart('${item.id}')" title="Remove item">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  function applyPromoCode(code) {
    if (!code) return;
    const cleanCode = code.trim().toUpperCase();

    if (cleanCode === 'DAS20') {
      AppState.appliedCoupon = { code: 'DAS20', discountPercent: 20 };
      showToast('Coupon DAS20 applied! You get 20% privilege discount.', 'gold');
    } else if (cleanCode === 'STYLE10') {
      AppState.appliedCoupon = { code: 'STYLE10', discountPercent: 10 };
      showToast('Coupon STYLE10 applied! 10% discount subtracted.', 'pink');
    } else if (cleanCode === 'FIRST500') {
      AppState.appliedCoupon = { code: 'FIRST500', fixed: 500 };
      showToast('Coupon FIRST500 applied! ₹500 discount subtracted.', 'gold');
    } else {
      showToast('Invalid coupon code. Try: DAS20 or STYLE10', 'danger');
      return;
    }

    // Update UI elements
    el.appliedCouponPill.style.display = 'flex';
    el.appliedCouponName.textContent = AppState.appliedCoupon.code;
    el.couponDiscountRate.textContent = AppState.appliedCoupon.discountPercent ? `${AppState.appliedCoupon.discountPercent}%` : '₹500';

    renderCartPage();
    setupCheckoutView();
  }

  function removePromoCode() {
    AppState.appliedCoupon = null;
    el.appliedCouponPill.style.display = 'none';
    renderCartPage();
    setupCheckoutView();
    showToast('Promo code removed', 'danger');
  }

  /* ==========================================================================
     11. CHECKOUT VIEW CONTROLLER
     ========================================================================== */
  function setupCheckoutView() {
    if (AppState.cart.length === 0) {
      showToast('Your bag is empty. Please select garments before checkout.', 'danger');
      navigateTo('#shop');
      return;
    }

    // Prefill user information if logged in
    if (AppState.currentUser) {
      el.checkoutName.value = AppState.currentUser.name || '';
      el.checkoutEmail.value = AppState.currentUser.email || '';
      el.checkoutPhone.value = AppState.currentUser.phone || '';
      if (AppState.currentUser.city) el.checkoutCity.value = AppState.currentUser.city;
    }

    // Prefill default address if available
    const defaultAddr = AppState.addresses.find(a => a.isDefault);
    if (defaultAddr) {
      el.checkoutAddress.value = defaultAddr.line || '';
      el.checkoutCity.value = defaultAddr.city || '';
      el.checkoutPincode.value = defaultAddr.pincode || '';
      if (defaultAddr.state) el.checkoutState.value = defaultAddr.state;
    }

    // Render Preview Items
    el.checkoutItemsPreview.innerHTML = AppState.cart.map(item => `
      <div class="checkout-preview-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="preview-item-info">
          <h5>${item.name}</h5>
          <span>Qty: ${item.quantity} | Size: ${item.size} | Color: ${item.color}</span>
        </div>
        <strong>${formatINR(item.price * item.quantity)}</strong>
      </div>
    `).join('');

    // Summary calculation
    const { subtotal, discount, finalTotal } = calculateCartTotals();
    el.checkoutSubtotalText.textContent = formatINR(subtotal);
    el.checkoutFinalTotalText.textContent = formatINR(finalTotal);

    if (discount > 0) {
      el.checkoutDiscountRow.style.display = 'flex';
      el.checkoutDiscountText.textContent = `-${formatINR(discount)}`;
    } else {
      el.checkoutDiscountRow.style.display = 'none';
    }
  }

  function handleOrderPlacement(e) {
    e.preventDefault();

    // Form Validations
    let isValid = true;
    const name = el.checkoutName.value.trim();
    const email = el.checkoutEmail.value.trim();
    const phone = el.checkoutPhone.value.trim();
    const pincode = el.checkoutPincode.value.trim();
    const address = el.checkoutAddress.value.trim();
    const city = el.checkoutCity.value.trim();
    const state = el.checkoutState.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const pinRegex = /^\d{6}$/;

    // Clear errors
    document.querySelectorAll('.form-error').forEach(err => err.textContent = '');

    if (!name) {
      document.getElementById('errCheckoutName').textContent = 'Please enter your full name';
      isValid = false;
    }
    if (!email || !emailRegex.test(email)) {
      document.getElementById('errCheckoutEmail').textContent = 'Enter a valid email address';
      isValid = false;
    }
    if (!phone || !phoneRegex.test(phone)) {
      document.getElementById('errCheckoutPhone').textContent = 'Enter a valid 10-digit mobile number';
      isValid = false;
    }
    if (!pincode || !pinRegex.test(pincode)) {
      document.getElementById('errCheckoutPincode').textContent = 'Enter a valid 6-digit Indian PIN code';
      isValid = false;
    }
    if (!address) {
      document.getElementById('errCheckoutAddress').textContent = 'Please provide your street or flat address';
      isValid = false;
    }
    if (!city) {
      document.getElementById('errCheckoutCity').textContent = 'Please enter your city';
      isValid = false;
    }
    if (!state) {
      document.getElementById('errCheckoutState').textContent = 'Please select your state';
      isValid = false;
    }

    if (!isValid) return;

    // Selected payment method
    const paymentMethodEl = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = paymentMethodEl ? paymentMethodEl.value.toUpperCase() : 'COD';

    const { subtotal, discount, shipping, finalTotal } = calculateCartTotals();
    const demoOrderId = `SH-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const newOrder = {
      orderId: demoOrderId,
      date: today,
      customer: { name, email, phone },
      address: `${address}, ${city}, ${state} - ${pincode}`,
      items: [...AppState.cart],
      subtotal,
      discount,
      shipping,
      total: finalTotal,
      paymentMethod: paymentMethod === 'COD' ? 'Cash on Delivery' : paymentMethod === 'UPI' ? 'UPI Demo' : 'Card Demo',
      status: 'Confirmed'
    };

    // Save order in LocalStorage
    AppState.orders.unshift(newOrder);
    localStorage.setItem(StorageKey.ORDERS, JSON.stringify(AppState.orders));

    // Clear cart
    AppState.cart = [];
    AppState.appliedCoupon = null;
    saveCart();

    // Setup Success Confirmation Screen
    renderOrderConfirmation(newOrder);
    navigateTo('#order-success');
    showToast(`Order ${demoOrderId} successfully placed!`, 'gold');
  }

  function renderOrderConfirmation(order) {
    el.successOrderId.textContent = order.orderId;
    el.successOrderDate.textContent = order.date;

    el.successCustomerDetails.innerHTML = `
      <p><strong>Billed & Shipped To:</strong> ${order.customer.name} (${order.customer.phone})</p>
      <p><strong>Delivery Destination:</strong> ${order.address}</p>
      <p><strong>Payment Chosen:</strong> <span class="badge-tag">${order.paymentMethod}</span></p>
    `;

    el.successItemsTable.innerHTML = order.items.map(it => `
      <div class="receipt-item-row">
        <span>${it.name} (${it.size}, ${it.color}) &times; ${it.quantity}</span>
        <strong>${formatINR(it.price * it.quantity)}</strong>
      </div>
    `).join('');

    el.successTotals.innerHTML = `
      <div class="receipt-item-row">
        <span>Garment Subtotal:</span>
        <span>${formatINR(order.subtotal)}</span>
      </div>
      ${order.discount > 0 ? `
      <div class="receipt-item-row discount-green">
        <span>Privilege Discount:</span>
        <span>-${formatINR(order.discount)}</span>
      </div>` : ''}
      <div class="receipt-item-row">
        <span>Express Delivery:</span>
        <span class="free-shipping-tag">FREE</span>
      </div>
      <div class="receipt-total-highlight">
        <span>Final Paid Amount:</span>
        <span>${formatINR(order.total)}</span>
      </div>
    `;
  }

  /* ==========================================================================
     12. AUTHENTICATION & USER MANAGEMENT
     ========================================================================== */
  function updateAuthHeaderUI() {
    if (AppState.currentUser) {
      el.userNavName.textContent = AppState.currentUser.name.split(' ')[0];
      el.accountMenu.innerHTML = `
        <div style="padding: 10px 18px; border-bottom: 1px solid #eee;">
          <strong>${AppState.currentUser.name}</strong>
          <div style="font-size: 0.78rem; color: #666;">${AppState.currentUser.email}</div>
        </div>
        <a href="#account"><i class="fa-solid fa-box-open"></i> Order History</a>
        <a href="#account"><i class="fa-regular fa-id-card"></i> Profile & Addresses</a>
        <a href="#wishlist"><i class="fa-regular fa-heart"></i> My Wishlist</a>
        <hr>
        <button onclick="window.StyleHub.logout()"><i class="fa-solid fa-right-from-bracket"></i> Sign Out</button>
      `;
    } else {
      el.userNavName.textContent = 'Sign In';
      el.accountMenu.innerHTML = `
        <a href="#auth"><i class="fa-solid fa-right-to-bracket"></i> Member Sign In</a>
        <a href="#auth" onclick="window.StyleHub.switchAuthTab('register')"><i class="fa-solid fa-user-plus"></i> Create Account</a>
        <hr>
        <a href="#about"><i class="fa-solid fa-gem"></i> About StyleHub</a>
        <a href="#contact"><i class="fa-solid fa-headset"></i> Customer Concierge</a>
      `;
    }
  }

  function handleLogin(e) {
    e.preventDefault();
    const email = el.loginEmail.value.trim();
    const pass = el.loginPassword.value;

    document.getElementById('errLoginEmail').textContent = '';
    document.getElementById('errLoginPassword').textContent = '';

    if (!email) {
      document.getElementById('errLoginEmail').textContent = 'Please enter your email address';
      return;
    }
    if (!pass) {
      document.getElementById('errLoginPassword').textContent = 'Please enter your password';
      return;
    }

    const users = JSON.parse(localStorage.getItem(StorageKey.USERS)) || [];
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);

    if (matched) {
      AppState.currentUser = matched;
      localStorage.setItem(StorageKey.CURRENT_USER, JSON.stringify(matched));
      updateAuthHeaderUI();
      showToast(`Welcome back, ${matched.name}!`, 'gold');
      navigateTo('#account');
    } else {
      document.getElementById('errLoginPassword').textContent = 'Invalid email or password. Use demo login or register.';
    }
  }

  function handleRegister(e) {
    e.preventDefault();
    const name = el.regName.value.trim();
    const email = el.regEmail.value.trim();
    const phone = el.regPhone.value.trim();
    const pass = el.regPassword.value;
    const confirmPass = el.regConfirmPassword.value;

    document.querySelectorAll('.auth-form .form-error').forEach(err => err.textContent = '');

    let valid = true;
    if (!name) {
      document.getElementById('errRegName').textContent = 'Please enter your name';
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('errRegEmail').textContent = 'Enter a valid email address';
      valid = false;
    }
    if (!pass || pass.length < 6) {
      document.getElementById('errRegPassword').textContent = 'Password must be at least 6 characters';
      valid = false;
    }
    if (pass !== confirmPass) {
      document.getElementById('errRegConfirmPassword').textContent = 'Passwords do not match';
      valid = false;
    }

    if (!valid) return;

    const users = JSON.parse(localStorage.getItem(StorageKey.USERS)) || [];
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      document.getElementById('errRegEmail').textContent = 'Email already registered. Please sign in.';
      return;
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      password: pass,
      city: 'Bengaluru'
    };

    users.push(newUser);
    localStorage.setItem(StorageKey.USERS, JSON.stringify(users));

    AppState.currentUser = newUser;
    localStorage.setItem(StorageKey.CURRENT_USER, JSON.stringify(newUser));
    updateAuthHeaderUI();

    showToast(`Account created! Welcome to StyleHub, ${name}.`, 'gold');
    navigateTo('#account');
  }

  function quickDemoLogin() {
    const demoUser = {
      id: 'usr-001',
      name: 'Yashwanth J',
      email: 'yashwanth@example.com',
      password: 'password123',
      phone: '9876543210',
      city: 'Bengaluru'
    };
    AppState.currentUser = demoUser;
    localStorage.setItem(StorageKey.CURRENT_USER, JSON.stringify(demoUser));
    updateAuthHeaderUI();
    showToast('Signed in via One-Click Demo Mode!', 'gold');
    navigateTo('#account');
  }

  function logout() {
    AppState.currentUser = null;
    localStorage.removeItem(StorageKey.CURRENT_USER);
    updateAuthHeaderUI();
    showToast('Signed out of StyleHub session', 'pink');
    navigateTo('#home');
  }

  /* ==========================================================================
     13. MY ACCOUNT DASHBOARD
     ========================================================================== */
  function renderAccountDashboard() {
    if (!AppState.currentUser) return;

    el.accountDisplayName.textContent = AppState.currentUser.name;
    el.accountDisplayEmail.textContent = AppState.currentUser.email;

    // Initials Avatar
    const initials = AppState.currentUser.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
    el.accountAvatar.textContent = initials || 'SH';

    // Profile inputs
    el.profileName.value = AppState.currentUser.name;
    el.profileEmail.value = AppState.currentUser.email;
    el.profilePhone.value = AppState.currentUser.phone || '';
    el.profileCity.value = AppState.currentUser.city || '';

    // Render Order History
    renderOrderHistory();

    // Render Addresses
    renderSavedAddresses();

    // Render Wishlist in tab
    renderAccountWishlistTab();
  }

  function renderOrderHistory() {
    if (AppState.orders.length === 0) {
      el.ordersListContainer.innerHTML = `
        <div class="text-center" style="padding: 40px 20px;">
          <p class="text-muted">You have not placed any orders yet.</p>
          <a href="#shop" class="btn btn-primary btn-sm mt-2">Discover Apparel</a>
        </div>
      `;
      return;
    }

    el.ordersListContainer.innerHTML = AppState.orders.map(order => `
      <div class="order-history-card">
        <div class="order-card-header">
          <div class="order-meta-info">
            <div>
              <span>ORDER ID</span>
              <strong>${order.orderId}</strong>
            </div>
            <div>
              <span>PLACED ON</span>
              <strong>${order.date}</strong>
            </div>
            <div>
              <span>TOTAL AMOUNT</span>
              <strong>${formatINR(order.total)}</strong>
            </div>
          </div>
          <span class="order-status-badge status-confirmed">
            <i class="fa-solid fa-circle-check"></i> ${order.status}
          </span>
        </div>

        <div class="order-items-preview-row">
          ${order.items.map(it => `
            <div class="order-item-mini">
              <img src="${it.image}" alt="${it.name}">
              <div>
                <strong>${it.name}</strong>
                <div class="text-muted">${it.size} | ${it.color} | Qty: ${it.quantity}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Tracking Timeline Simulator -->
        <div class="tracking-stepper">
          <div class="tracking-step done">
            <div class="step-dot"><i class="fa-solid fa-check"></i></div>
            <span class="step-label">Confirmed</span>
          </div>
          <div class="tracking-step done">
            <div class="step-dot"><i class="fa-solid fa-check"></i></div>
            <span class="step-label">Packed</span>
          </div>
          <div class="tracking-step current">
            <div class="step-dot"><i class="fa-solid fa-truck-fast"></i></div>
            <span class="step-label">In Transit</span>
          </div>
          <div class="tracking-step">
            <div class="step-dot"><i class="fa-solid fa-house"></i></div>
            <span class="step-label">Delivered</span>
          </div>
        </div>

        <div class="flex-between" style="font-size: 0.82rem; color: #666; padding-top: 10px; border-top: 1px solid #eee;">
          <span>Shipped to: <strong>${order.address}</strong></span>
          <span>Payment: <strong>${order.paymentMethod}</strong></span>
        </div>
      </div>
    `).join('');
  }

  function renderSavedAddresses() {
    el.savedAddressesGrid.innerHTML = AppState.addresses.map(addr => `
      <div class="address-card ${addr.isDefault ? 'default' : ''}">
        <div class="flex-between mb-2">
          <strong>${addr.title}</strong>
          ${addr.isDefault ? '<span class="default-badge">DEFAULT</span>' : ''}
        </div>
        <p style="font-size: 0.9rem; margin-bottom: 4px;"><strong>${addr.name}</strong> (${addr.phone})</p>
        <p style="font-size: 0.85rem; color: #666; margin-bottom: 14px;">${addr.line}, ${addr.city}, ${addr.state} - ${addr.pincode}</p>
        <div style="font-size: 0.8rem;">
          <button class="btn-text-link" onclick="window.StyleHub.deleteAddress('${addr.id}')">Remove</button>
        </div>
      </div>
    `).join('');
  }

  function renderAccountWishlistTab() {
    const items = PRODUCTS.filter(p => AppState.wishlist.includes(p.id));
    if (items.length === 0) {
      el.accountWishlistGrid.innerHTML = '<p class="text-muted">No items in your wishlist.</p>';
      return;
    }
    el.accountWishlistGrid.innerHTML = items.map(createProductCardHTML).join('');
  }

  /* ==========================================================================
     14. WISHLIST ENGINE (STANDALONE & BADGES)
     ========================================================================== */
  function toggleWishlist(productId) {
    const index = AppState.wishlist.indexOf(productId);
    const prod = PRODUCTS.find(p => p.id === productId);
    const name = prod ? prod.name : 'Garment';

    if (index > -1) {
      AppState.wishlist.splice(index, 1);
      showToast(`Removed "${name}" from your wishlist`, 'danger');
    } else {
      AppState.wishlist.push(productId);
      showToast(`Saved "${name}" to your wishlist!`, 'pink');
    }

    saveWishlist();

    // Re-render relevant grids
    renderWishlistPage();
    renderCatalog();
    renderHomeSections();

    // Update detail button if on detail view
    if (AppState.detailSelection.product && AppState.detailSelection.product.id === productId) {
      const isWishlisted = AppState.wishlist.includes(productId);
      el.detailWishlistBtn.className = `wishlist-float-btn ${isWishlisted ? 'active' : ''}`;
      el.detailWishlistBtn.innerHTML = `<i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    }
  }

  function updateWishlistBadges() {
    const count = AppState.wishlist.length;
    el.wishlistCount.textContent = count;
    if (el.mobileBottomWishlistCount) el.mobileBottomWishlistCount.textContent = count;
    if (el.wishlistCountLabel) el.wishlistCountLabel.textContent = `${count} items in your wishlist`;
  }

  function renderWishlistPage() {
    const items = PRODUCTS.filter(p => AppState.wishlist.includes(p.id));
    updateWishlistBadges();

    if (items.length === 0) {
      el.wishlistProductsGrid.innerHTML = '';
      el.wishlistEmptyState.style.display = 'block';
    } else {
      el.wishlistEmptyState.style.display = 'none';
      el.wishlistProductsGrid.innerHTML = items.map(createProductCardHTML).join('');
    }
  }

  function moveAllWishlistToCart() {
    if (AppState.wishlist.length === 0) {
      showToast('Your wishlist is empty', 'danger');
      return;
    }
    const items = PRODUCTS.filter(p => AppState.wishlist.includes(p.id));
    items.forEach(p => {
      addToCart(p, p.sizes[0], p.colors[0]?.name || 'Standard', 1);
    });
    AppState.wishlist = [];
    saveWishlist();
    renderWishlistPage();
    showToast('Moved all wishlist pieces to your bag!', 'gold');
  }

  /* ==========================================================================
     15. SEARCH AUTOCOMPLETE & LIVE DROPDOWN
     ========================================================================== */
  function handleSearchInput(query) {
    if (!query || query.trim().length === 0) {
      el.searchDropdown.style.display = 'none';
      el.clearSearchBtn.style.display = 'none';
      return;
    }

    el.clearSearchBtn.style.display = 'block';
    const q = query.toLowerCase().trim();
    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      el.searchDropdown.innerHTML = '<div style="padding: 16px; text-align: center; color: #666; font-size: 0.85rem;">No garments found matching query.</div>';
    } else {
      el.searchDropdown.innerHTML = matches.map(p => `
        <div class="search-preview-item" onclick="window.StyleHub.selectSearchMatch('${p.id}')">
          <img src="${p.image}" alt="${p.name}">
          <div class="search-preview-info">
            <h5>${p.name}</h5>
            <span>${formatINR(p.price)}</span> &bull; <small style="color: #666;">${p.category}'s ${p.type}</small>
          </div>
        </div>
      `).join('');
    }
    el.searchDropdown.style.display = 'block';
  }

  /* ==========================================================================
     16. QUICK VIEW MODAL
     ========================================================================== */
  function openQuickView(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    el.quickViewContent.innerHTML = `
      <div class="quick-view-grid">
        <div class="quick-view-img">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <div>
          <span class="detail-dept-badge">${prod.category.toUpperCase()}'S ${prod.type.toUpperCase()}</span>
          <h2 style="font-size: 1.6rem; margin: 6px 0 10px;">${prod.name}</h2>
          
          <div class="detail-rating-row">
            <span class="rating-stars">${renderStars(prod.rating)}</span>
            <span class="rating-score">${prod.rating}</span>
            <span class="reviews-count">(${prod.reviews} reviews)</span>
          </div>

          <div class="detail-pricing-box" style="margin-bottom: 16px; padding: 12px 16px;">
            <span class="detail-current-price" style="font-size: 1.6rem;">${formatINR(prod.price)}</span>
            <span class="detail-original-price">${formatINR(prod.originalPrice)}</span>
            <span class="detail-savings">${prod.discount}% OFF</span>
          </div>

          <p style="font-size: 0.88rem; color: #555; margin-bottom: 18px;">${prod.description}</p>

          <div style="margin-bottom: 16px;">
            <strong style="font-size: 0.85rem;">Available Sizes:</strong>
            <div class="detail-size-options mt-1">
              ${prod.sizes.map((s, idx) => `
                <span class="detail-size-chip ${idx === 0 ? 'active' : ''}">${s}</span>
              `).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-primary flex-1" onclick="window.StyleHub.quickAddToCart('${prod.id}'); window.StyleHub.closeQuickView();">
              <i class="fa-solid fa-bag-shopping"></i> Add to Bag
            </button>
            <button class="btn btn-outline" onclick="window.StyleHub.viewProduct('${prod.id}'); window.StyleHub.closeQuickView();">
              Full Details &rarr;
            </button>
          </div>
        </div>
      </div>
    `;

    el.quickViewModal.classList.add('active');
  }

  function closeQuickView() {
    el.quickViewModal.classList.remove('active');
  }

  /* ==========================================================================
     17. EVENT LISTENERS ATTACHMENT
     ========================================================================== */
  function initEventListeners() {
    // Hash change routing
    window.addEventListener('hashchange', () => {
      navigateTo(window.location.hash);
    });

    // Mobile menu drawer
    el.mobileMenuBtn.addEventListener('click', () => {
      el.mobileDrawer.classList.add('active');
      el.mobileDrawerOverlay.classList.add('active');
    });
    el.closeDrawerBtn.addEventListener('click', closeAllModalsAndDrawers);
    el.mobileDrawerOverlay.addEventListener('click', closeAllModalsAndDrawers);

    // Cart trigger
    el.cartTriggerBtn.addEventListener('click', openMiniCartDrawer);
    el.closeCartDrawerBtn.addEventListener('click', closeMiniCartDrawer);
    el.cartDrawerOverlay.addEventListener('click', closeMiniCartDrawer);

    // Header Search Input
    el.searchInput.addEventListener('input', (e) => handleSearchInput(e.target.value));
    el.clearSearchBtn.addEventListener('click', () => {
      el.searchInput.value = '';
      el.searchDropdown.style.display = 'none';
      el.clearSearchBtn.style.display = 'none';
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-search')) {
        el.searchDropdown.style.display = 'none';
      }
    });

    // Mobile Search
    el.mobileSearchBtn.addEventListener('click', () => {
      const q = el.mobileSearchInput.value.trim();
      if (q) {
        AppState.filter.searchQuery = q;
        closeAllModalsAndDrawers();
        navigateTo('#shop');
      }
    });

    // Mega Dropdown & Link Clicks across document
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const catFilter = link.getAttribute('data-filter-cat');
      const typeFilter = link.getAttribute('data-filter-type');
      const tagFilter = link.getAttribute('data-filter-tag');

      if (catFilter) {
        AppState.filter.category = catFilter;
        AppState.filter.type = typeFilter || null;
      }
      if (tagFilter === 'trending') AppState.filter.trendingOnly = true;
      if (tagFilter === 'new') AppState.filter.newOnly = true;
    });

    // Shop Sidebar Filters
    document.querySelectorAll('input[name="categoryFilter"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        setCategoryFilter(e.target.value);
      });
    });

    el.priceRangeInput.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      AppState.filter.maxPrice = val;
      el.priceIndicator.textContent = formatINR(val);
      renderCatalog();
    });

    // Size Filter Chips
    el.sizeFilterChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.size-chip');
      if (!chip) return;
      document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      AppState.filter.size = chip.getAttribute('data-size');
      renderCatalog();
    });

    // Color Filter Dots
    el.colorFilterDots.addEventListener('click', (e) => {
      const dot = e.target.closest('.color-dot');
      if (!dot) return;
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      AppState.filter.color = dot.getAttribute('data-color');
      renderCatalog();
    });

    // Tag checkboxes
    el.filterTrendingOnly.addEventListener('change', (e) => {
      AppState.filter.trendingOnly = e.target.checked;
      renderCatalog();
    });
    el.filterBestSellersOnly.addEventListener('change', (e) => {
      AppState.filter.bestSellersOnly = e.target.checked;
      renderCatalog();
    });
    el.filterNewOnly.addEventListener('change', (e) => {
      AppState.filter.newOnly = e.target.checked;
      renderCatalog();
    });

    el.sortBySelect.addEventListener('change', (e) => {
      AppState.filter.sortBy = e.target.value;
      renderCatalog();
    });

    el.resetFiltersBtn.addEventListener('click', resetAllFilters);
    el.resetCatalogSearchBtn.addEventListener('click', resetAllFilters);

    // Mobile filter toggle
    el.openMobileFilterBtn.addEventListener('click', () => {
      el.shopSidebar.classList.toggle('active');
    });

    // Product Detail Quantity
    el.detailQtyMinus.addEventListener('click', () => {
      let qty = parseInt(el.detailQtyInput.value, 10) || 1;
      if (qty > 1) {
        qty--;
        el.detailQtyInput.value = qty;
        AppState.detailSelection.quantity = qty;
      }
    });
    el.detailQtyPlus.addEventListener('click', () => {
      let qty = parseInt(el.detailQtyInput.value, 10) || 1;
      if (qty < 10) {
        qty++;
        el.detailQtyInput.value = qty;
        AppState.detailSelection.quantity = qty;
      }
    });

    // Product Detail Add to Cart
    el.detailAddToCartBtn.addEventListener('click', () => {
      if (!AppState.detailSelection.product) return;
      addToCart(
        AppState.detailSelection.product,
        AppState.detailSelection.selectedSize,
        AppState.detailSelection.selectedColor,
        AppState.detailSelection.quantity
      );
    });

    // Product Detail Instant Buy
    el.detailBuyNowBtn.addEventListener('click', () => {
      if (!AppState.detailSelection.product) return;
      addToCart(
        AppState.detailSelection.product,
        AppState.detailSelection.selectedSize,
        AppState.detailSelection.selectedColor,
        AppState.detailSelection.quantity
      );
      closeMiniCartDrawer();
      navigateTo('#checkout');
    });

    // Accordions
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        item.classList.toggle('active');
      });
    });

    // Cart Page actions
    el.clearCartBtn.addEventListener('click', clearCart);
    el.applyCouponBtn.addEventListener('click', () => applyPromoCode(el.cartCouponInput.value));
    el.removeCouponBtn.addEventListener('click', removePromoCode);
    el.checkoutApplyCouponBtn.addEventListener('click', () => applyPromoCode(el.checkoutCouponInput.value));

    // Checkout Form
    el.checkoutForm.addEventListener('submit', handleOrderPlacement);

    // Payment option toggle
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        document.querySelectorAll('.payment-option-label').forEach(lbl => lbl.classList.remove('selected'));
        e.target.closest('.payment-option-label').classList.add('selected');

        const val = e.target.value;
        const upiEl = document.getElementById('upiFields');
        const cardEl = document.getElementById('cardFields');
        if (upiEl) upiEl.style.display = val === 'upi' ? 'block' : 'none';
        if (cardEl) cardEl.style.display = val === 'card' ? 'block' : 'none';
      });
    });

    // Auth Forms & Tabs
    el.tabLoginBtn.addEventListener('click', () => window.StyleHub.switchAuthTab('login'));
    el.tabRegisterBtn.addEventListener('click', () => window.StyleHub.switchAuthTab('register'));
    el.quickDemoFillBtn.addEventListener('click', quickDemoLogin);
    el.formLogin.addEventListener('submit', handleLogin);
    el.formRegister.addEventListener('submit', handleRegister);

    // Password visibility toggles
    el.toggleLoginPass.addEventListener('click', () => {
      const type = el.loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
      el.loginPassword.setAttribute('type', type);
      el.toggleLoginPass.innerHTML = `<i class="fa-regular fa-${type === 'password' ? 'eye' : 'eye-slash'}"></i>`;
    });
    el.toggleRegPass.addEventListener('click', () => {
      const type = el.regPassword.getAttribute('type') === 'password' ? 'text' : 'password';
      el.regPassword.setAttribute('type', type);
      el.toggleRegPass.innerHTML = `<i class="fa-regular fa-${type === 'password' ? 'eye' : 'eye-slash'}"></i>`;
    });

    // Account Sign Out
    el.accountLogoutBtn.addEventListener('click', logout);

    // Account Tabs
    document.querySelectorAll('.account-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.account-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('.account-tab-panel').forEach(panel => {
          if (panel.id === `pane-${tab}`) {
            panel.style.display = 'block';
          } else {
            panel.style.display = 'none';
          }
        });
      });
    });

    // Profile Update Form
    el.profileUpdateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!AppState.currentUser) return;
      AppState.currentUser.name = el.profileName.value.trim();
      AppState.currentUser.phone = el.profilePhone.value.trim();
      AppState.currentUser.city = el.profileCity.value.trim();
      localStorage.setItem(StorageKey.CURRENT_USER, JSON.stringify(AppState.currentUser));
      updateAuthHeaderUI();
      renderAccountDashboard();
      showToast('Profile updated successfully!', 'gold');
    });

    // Wishlist Page
    el.moveAllWishlistToCartBtn.addEventListener('click', moveAllWishlistToCart);

    // Contact Form
    el.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.contactName.value.trim();
      const email = el.contactEmail.value.trim();
      const subject = el.contactSubject.value;
      const message = el.contactMessage.value.trim();

      let valid = true;
      document.querySelectorAll('#contactForm .form-error').forEach(err => err.textContent = '');

      if (!name) {
        document.getElementById('errContactName').textContent = 'Please enter your name';
        valid = false;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('errContactEmail').textContent = 'Enter a valid email address';
        valid = false;
      }
      if (!subject) {
        document.getElementById('errContactSubject').textContent = 'Please select a subject';
        valid = false;
      }
      if (!message) {
        document.getElementById('errContactMessage').textContent = 'Please compose your message';
        valid = false;
      }

      if (!valid) return;

      showToast(`Thank you, ${name}! Your inquiry has been logged. Our concierge will reach out within 4 hours.`, 'gold', 5000);
      el.contactForm.reset();
    });

    // Newsletter Form
    el.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = el.newsletterEmail.value.trim();
      if (email) {
        showToast(`Privilege Welcome! Your ₹500 voucher code is: FIRST500`, 'gold', 6000);
        el.newsletterForm.reset();
      }
    });

    // Modals
    el.closeQuickViewBtn.addEventListener('click', closeQuickView);
    el.quickViewModal.addEventListener('click', (e) => {
      if (e.target === el.quickViewModal) closeQuickView();
    });

    el.openSizeGuideBtn.addEventListener('click', () => el.sizeGuideModal.classList.add('active'));
    el.closeSizeGuideBtn.addEventListener('click', () => el.sizeGuideModal.classList.remove('active'));
    el.sizeGuideModal.addEventListener('click', (e) => {
      if (e.target === el.sizeGuideModal) el.sizeGuideModal.classList.remove('active');
    });

    // Scroll to Top
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        el.scrollTopBtn.classList.add('visible');
      } else {
        el.scrollTopBtn.classList.remove('visible');
      }
    });
    el.scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     18. GLOBAL WINDOW BRIDGE (FOR INLINE ATTRIBUTE CALLS)
     ========================================================================== */
  window.StyleHub = {
    viewProduct: (id) => navigateTo(`#product/${id}`),
    toggleWishlist: (id) => toggleWishlist(id),
    openQuickView: (id) => openQuickView(id),
    closeQuickView: () => closeQuickView(),
    quickAddToCart: (id) => {
      const prod = PRODUCTS.find(p => p.id === id);
      if (prod) {
        addToCart(prod, prod.sizes[0], prod.colors[0]?.name || 'Standard', 1);
      }
    },
    switchDetailImage: (src, thumbEl) => {
      el.detailMainImage.src = src;
      document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumbEl.classList.add('active');
    },
    selectDetailColor: (colorName, chipEl) => {
      AppState.detailSelection.selectedColor = colorName;
      el.selectedColorLabel.textContent = colorName;
      document.querySelectorAll('.detail-color-chip').forEach(c => c.classList.remove('active'));
      chipEl.classList.add('active');
    },
    selectDetailSize: (sizeName, chipEl) => {
      AppState.detailSelection.selectedSize = sizeName;
      el.selectedSizeLabel.textContent = sizeName;
      document.querySelectorAll('.detail-size-chip').forEach(s => s.classList.remove('active'));
      chipEl.classList.add('active');
    },
    closeMiniCartDrawer: () => closeMiniCartDrawer(),
    removeFromCart: (cartItemId) => removeFromCart(cartItemId),
    updateQuantity: (cartItemId, delta) => updateCartQuantity(cartItemId, delta),
    resetFilter: (type) => {
      if (type === 'category') AppState.filter.category = 'all';
      if (type === 'type') AppState.filter.type = null;
      if (type === 'price') {
        AppState.filter.maxPrice = 10000;
        el.priceRangeInput.value = 10000;
        el.priceIndicator.textContent = '₹10,000';
      }
      if (type === 'size') {
        AppState.filter.size = 'all';
        document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.size-chip[data-size="all"]').classList.add('active');
      }
      if (type === 'color') {
        AppState.filter.color = 'all';
        document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        document.querySelector('.color-dot[data-color="all"]').classList.add('active');
      }
      if (type === 'search') {
        AppState.filter.searchQuery = '';
        el.searchInput.value = '';
        el.clearSearchBtn.style.display = 'none';
      }
      renderCatalog();
    },
    selectSearchMatch: (prodId) => {
      el.searchDropdown.style.display = 'none';
      el.searchInput.value = '';
      navigateTo(`#product/${prodId}`);
    },
    switchAuthTab: (tab) => {
      if (tab === 'login') {
        el.tabLoginBtn.classList.add('active');
        el.tabRegisterBtn.classList.remove('active');
        el.formLogin.style.display = 'block';
        el.formRegister.style.display = 'none';
      } else {
        el.tabLoginBtn.classList.remove('active');
        el.tabRegisterBtn.classList.add('active');
        el.formLogin.style.display = 'none';
        el.formRegister.style.display = 'block';
      }
    },
    logout: () => logout(),
    deleteAddress: (id) => {
      AppState.addresses = AppState.addresses.filter(a => a.id !== id);
      localStorage.setItem(StorageKey.ADDRESSES, JSON.stringify(AppState.addresses));
      renderSavedAddresses();
      showToast('Address deleted', 'danger');
    }
  };

  /* ==========================================================================
     19. INITIALIZATION BOOTSTRAPPER
     ========================================================================== */
  function init() {
    updateAuthHeaderUI();
    updateCartBadges();
    updateWishlistBadges();
    renderHomeSections();
    startCountdownTimer();
    initEventListeners();

    // Handle initial route
    navigateTo(window.location.hash || '#home', false);
  }

  // Run on DOM loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
