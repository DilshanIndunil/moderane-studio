export interface Product {
  slug: string;
  name: string;
  gender: "women" | "men";
  eyebrow: string;
  category: string;
  breadcrumbCategory: string;
  price: number;
  priceFormatted: string;
  rating: string;
  reviews: string;
  description: string;
  colors: string[];
  sizes: string[];
  productInfo: string;
  materialsAndCare: string;
  sizeAndFit: string;
  shippingAndReturns: string;
  image: string;
  relatedSlugs: string[];
}

export const PRODUCTS: Product[] = [
  {
    "slug": "relaxed-cotton-shirt",
    "name": "Relaxed Cotton Shirt",
    "gender": "women",
    "eyebrow": "WOMEN’S SHIRTS",
    "category": "Women’s Shirts",
    "breadcrumbCategory": "Shirts",
    "price": 68,
    "priceFormatted": "$68",
    "rating": "4.9",
    "reviews": "124 Reviews",
    "description": "An effortless everyday essential with a relaxed silhouette, clean detailing, and a soft cotton feel. Designed to bring comfort and understated style to your daily wardrobe.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Premium cotton fabric · Relaxed fit · Button-front closure · Designed for everyday wear",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/L8yrZYQOkec5SoeqynovcJwKzg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "essential-ribbed-tank",
    "name": "Essential Ribbed Tank",
    "gender": "women",
    "eyebrow": "WOMEN’S TOPS",
    "category": "Women’s Tops",
    "breadcrumbCategory": "Tops",
    "price": 38,
    "priceFormatted": "$38",
    "rating": "4.8",
    "reviews": "212 Reviews",
    "description": "A close-fitting ribbed tank with a clean scoop neck. The layer you will wear under everything, and on its own when the weather allows.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Fine-rib cotton stretch · Slim fit · Scoop neckline · Easy to layer",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/QLrgH86I2gXl4oXM129YUkEUPo.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "modern-wide-leg-trousers",
    "name": "Modern Wide-Leg Trousers",
    "gender": "women",
    "eyebrow": "WOMEN’S TROUSERS",
    "category": "Women’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 95,
    "priceFormatted": "$95",
    "rating": "4.8",
    "reviews": "97 Reviews",
    "description": "Fluid wide-leg trousers with a high waist and pressed front crease. Polished enough for the office, relaxed enough for the weekend.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Cotton twill · High-rise wide leg · Side pockets · Pressed front crease",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/NSbz1z2dhUmVi6Do64IodUUKa4.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "soft-knit-cardigan",
    "name": "Soft Knit Cardigan",
    "gender": "women",
    "eyebrow": "WOMEN’S KNITWEAR",
    "category": "Women’s Knitwear",
    "breadcrumbCategory": "Knitwear",
    "price": 115,
    "priceFormatted": "$115",
    "rating": "4.9",
    "reviews": "81 Reviews",
    "description": "A cloud-soft cardigan with a relaxed shape and horn-effect buttons. Throw it over a tank in the morning and keep it on all day.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Wool and cotton blend · Relaxed fit · Ribbed trims · Horn-effect buttons",
    "materialsAndCare": "Crafted from a soft, breathable fine-gauge knit blend designed to hold its shape wear after wear. Hand wash cold or dry clean gently. Reshape and lay flat to dry away from direct heat.",
    "sizeAndFit": "Relaxed, layer-friendly silhouette designed to drape cleanly over tees and shirting. Fits true to size — take your usual size for an effortless everyday fit, or size down for a closer look.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/5INFdIxl1R7nyCN2FdMWDb3MZnA.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "everyday-linen-dress",
    "name": "Everyday Linen Dress",
    "gender": "women",
    "eyebrow": "WOMEN’S DRESSES",
    "category": "Women’s Dresses",
    "breadcrumbCategory": "Dresses",
    "price": 120,
    "priceFormatted": "$120",
    "rating": "4.7",
    "reviews": "64 Reviews",
    "description": "A softly structured midi dress in breathable linen. A simple shape that moves well and looks considered from morning to evening.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Linen blend · Midi length · Adjustable straps · Hidden side pockets",
    "materialsAndCare": "Woven from 100% breathable European flax linen that softens naturally with every wash. Machine wash cold on a gentle cycle with similar neutral tones. Line dry and steam lightly while damp.",
    "sizeAndFit": "Easy, airy silhouette with gentle movement through the body. Fits true to size — designed for relaxed everyday comfort from warm mornings to late evenings.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/dRLTNJarKsc2ZxUqym8xrdMyf2g.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "minimal-oversized-blazer",
    "name": "Minimal Oversized Blazer",
    "gender": "women",
    "eyebrow": "WOMEN’S OUTERWEAR",
    "category": "Women’s Outerwear",
    "breadcrumbCategory": "Outerwear",
    "price": 145,
    "priceFormatted": "$145",
    "rating": "4.9",
    "reviews": "58 Reviews",
    "description": "A single-breasted blazer with an easy oversized cut and softened shoulders. The quiet anchor of a modern wardrobe.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Cotton and wool blend · Oversized fit · Single-breasted · Fully lined",
    "materialsAndCare": "Constructed from structured, mid-weight woven cotton and wool-blend suiting with clean interior finishing. Dry clean recommended or gentle cold spot clean to preserve tailoring.",
    "sizeAndFit": "Considered relaxed tailoring with soft shoulder structure that layers easily over knitwear and tees. Fits true to size; size down if you prefer a closer architectural fit.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/KU2GLFjaIrSBsurC6YFkMFZY8.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "classic-straight-jeans",
    "name": "Classic Straight Jeans",
    "gender": "women",
    "eyebrow": "WOMEN’S TROUSERS",
    "category": "Women’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 98,
    "priceFormatted": "$98",
    "rating": "4.8",
    "reviews": "143 Reviews",
    "description": "A clean straight-leg jean with a mid-rise waist and a full-length hem. Built to be worn often and to get better with time.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Organic cotton denim · Mid-rise straight leg · Five-pocket design · Full length",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/VC1i34iUVvTjvhSp6yXlljsM9ds.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "essential-long-sleeve-tee",
    "name": "Essential Long Sleeve Tee",
    "gender": "women",
    "eyebrow": "WOMEN’S TOPS",
    "category": "Women’s Tops",
    "breadcrumbCategory": "Tops",
    "price": 48,
    "priceFormatted": "$48",
    "rating": "4.8",
    "reviews": "109 Reviews",
    "description": "A refined long sleeve tee with a soft hand and a neat crew neck. Simple, breathable, and endlessly easy to style.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Soft cotton jersey · Regular fit · Crew neck · Year-round weight",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/ifxOILAmILws0QzhYDXUIWBBCI.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "the-everyday-oversized-shirt",
    "name": "The Everyday Oversized Shirt",
    "gender": "women",
    "eyebrow": "WOMEN’S SHIRTS",
    "category": "Women’s Shirts",
    "breadcrumbCategory": "Shirts",
    "price": 68,
    "priceFormatted": "$68",
    "rating": "4.9",
    "reviews": "156 Reviews",
    "description": "A crisp oversized shirt with a relaxed drape and a curved hem. Wear it buttoned, open over a tank, or tucked into trousers.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Crisp cotton poplin · Oversized fit · Curved hem · Mother-of-pearl buttons",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/YRyEwyPwvMAMqIVoY9722Inmagk.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "essential-relaxed-trousers",
    "name": "Essential Relaxed Trousers",
    "gender": "women",
    "eyebrow": "WOMEN’S TROUSERS",
    "category": "Women’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 92,
    "priceFormatted": "$92",
    "rating": "4.8",
    "reviews": "88 Reviews",
    "description": "Easy relaxed trousers with an elasticated back waist and a tapered leg. All the comfort of loungewear with a tailored finish.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Cotton twill · Relaxed tapered leg · Elastic back waist · Front pleats",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/aiuScVfvJ8fSOro5z0lVauf4vc.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "relaxed-linen-shirt",
    "name": "Relaxed Linen Shirt",
    "gender": "women",
    "eyebrow": "WOMEN’S SHIRTS",
    "category": "Women’s Shirts",
    "breadcrumbCategory": "Shirts",
    "price": 78,
    "priceFormatted": "$78",
    "rating": "4.9",
    "reviews": "174 Reviews",
    "description": "A breathable linen shirt with a relaxed fit and a softly rolled collar. Cool on warm days and easy to layer when the season turns.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "European flax linen · Relaxed fit · Button-front closure · Curved hem",
    "materialsAndCare": "Woven from 100% breathable European flax linen that softens naturally with every wash. Machine wash cold on a gentle cycle with similar neutral tones. Line dry and steam lightly while damp.",
    "sizeAndFit": "Easy, airy silhouette with gentle movement through the body. Fits true to size — designed for relaxed everyday comfort from warm mornings to late evenings.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/rQdaMYCPuPyN9D5J4OxBlyb8M9o.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "everyday-straight-leg-pants",
    "name": "Everyday Straight-Leg Pants",
    "gender": "women",
    "eyebrow": "WOMEN’S TROUSERS",
    "category": "Women’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 95,
    "priceFormatted": "$95",
    "rating": "4.8",
    "reviews": "119 Reviews",
    "description": "A versatile straight-leg pant with a clean flat front and a comfortable mid-rise. The pair that works with everything.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Cotton twill · Mid-rise straight leg · Flat front · Slant pockets",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/XTyiI72gk4vtMwMEOfhyCg4kVPg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "minimal-wool-cardigan",
    "name": "Minimal Wool Cardigan",
    "gender": "women",
    "eyebrow": "WOMEN’S KNITWEAR",
    "category": "Women’s Knitwear",
    "breadcrumbCategory": "Knitwear",
    "price": 125,
    "priceFormatted": "$125",
    "rating": "4.9",
    "reviews": "92 Reviews",
    "description": "A refined V-neck cardigan in soft wool with a clean, buttoned front. A modern classic that adds warmth without bulk.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Merino wool blend · Relaxed fit · V-neck · Tonal buttons",
    "materialsAndCare": "Crafted from a soft, breathable fine-gauge knit blend designed to hold its shape wear after wear. Hand wash cold or dry clean gently. Reshape and lay flat to dry away from direct heat.",
    "sizeAndFit": "Relaxed, layer-friendly silhouette designed to drape cleanly over tees and shirting. Fits true to size — take your usual size for an effortless everyday fit, or size down for a closer look.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/fdp8pBRtSvowiYfHtUINRzxfwAk.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "essential-cotton-tee",
    "name": "Essential Cotton Tee",
    "gender": "women",
    "eyebrow": "WOMEN’S TOPS",
    "category": "Women’s Tops",
    "breadcrumbCategory": "Tops",
    "price": 42,
    "priceFormatted": "$42",
    "rating": "4.8",
    "reviews": "187 Reviews",
    "description": "A soft cotton tee with a relaxed crew neck and a slightly boxy shape. Your easiest everyday layer.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Soft cotton jersey · Relaxed fit · Crew neck · Pre-washed",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/i2GMCXBdlRHHaq4OjtUamcwy8Q8.jpg",
    "relatedSlugs": [
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "relaxed-linen-trousers",
    "name": "Relaxed Linen Trousers",
    "gender": "women",
    "eyebrow": "WOMEN’S TROUSERS",
    "category": "Women’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 95,
    "priceFormatted": "$95",
    "rating": "4.7",
    "reviews": "73 Reviews",
    "description": "Breezy linen trousers with a drawstring waist and a straight, relaxed leg. Made for warm days and slow weekends.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "European flax linen · Relaxed straight leg · Drawstring waist · Side pockets",
    "materialsAndCare": "Woven from 100% breathable European flax linen that softens naturally with every wash. Machine wash cold on a gentle cycle with similar neutral tones. Line dry and steam lightly while damp.",
    "sizeAndFit": "Easy, airy silhouette with gentle movement through the body. Fits true to size — designed for relaxed everyday comfort from warm mornings to late evenings.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/Uq868rUNWCAxQksqTMs3MtiGTHI.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "minimal-knit-cardigan",
    "name": "Minimal Knit Cardigan",
    "gender": "women",
    "eyebrow": "WOMEN’S KNITWEAR",
    "category": "Women’s Knitwear",
    "breadcrumbCategory": "Knitwear",
    "price": 115,
    "priceFormatted": "$115",
    "rating": "4.8",
    "reviews": "66 Reviews",
    "description": "A fine-gauge cardigan with a neat crew neck and slim ribbed trims. Light enough to layer, warm enough to wear alone.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Fine-gauge cotton knit · Regular fit · Crew neck · Ribbed trims",
    "materialsAndCare": "Crafted from a soft, breathable fine-gauge knit blend designed to hold its shape wear after wear. Hand wash cold or dry clean gently. Reshape and lay flat to dry away from direct heat.",
    "sizeAndFit": "Relaxed, layer-friendly silhouette designed to drape cleanly over tees and shirting. Fits true to size — take your usual size for an effortless everyday fit, or size down for a closer look.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/1QqWJuiklFnAmaxT7iuqEeyvEc.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "the-classic-knit-sweater",
    "name": "The Classic Knit Sweater",
    "gender": "men",
    "eyebrow": "MEN’S KNITWEAR",
    "category": "Men’s Knitwear",
    "breadcrumbCategory": "Knitwear",
    "price": 110,
    "priceFormatted": "$110",
    "rating": "4.9",
    "reviews": "132 Reviews",
    "description": "A medium-weight crew neck sweater knitted for warmth and longevity. The kind of piece you will reach for every cold morning.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Wool and cotton blend · Regular fit · Ribbed cuffs and hem · Crew neck",
    "materialsAndCare": "Crafted from a soft, breathable fine-gauge knit blend designed to hold its shape wear after wear. Hand wash cold or dry clean gently. Reshape and lay flat to dry away from direct heat.",
    "sizeAndFit": "Relaxed, layer-friendly silhouette designed to drape cleanly over tees and shirting. Fits true to size — take your usual size for an effortless everyday fit, or size down for a closer look.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/94MFUbUUcU9RT844D0P147c4GTg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "modern-cotton-tee",
    "name": "Modern Cotton Tee",
    "gender": "men",
    "eyebrow": "MEN’S T-SHIRTS",
    "category": "Men’s T-Shirts",
    "breadcrumbCategory": "T-Shirts",
    "price": 42,
    "priceFormatted": "$42",
    "rating": "4.8",
    "reviews": "201 Reviews",
    "description": "A clean, structured tee in heavyweight cotton that keeps its shape. The foundation of every outfit, made to last.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Heavyweight cotton · Regular fit · Ribbed crew neck · Pre-shrunk",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/bACKDjiFTL7bRj51NLsoKjB5tg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "everyday-overshirt",
    "name": "Everyday Overshirt",
    "gender": "men",
    "eyebrow": "MEN’S OUTERWEAR",
    "category": "Men’s Outerwear",
    "breadcrumbCategory": "Outerwear",
    "price": 88,
    "priceFormatted": "$88",
    "rating": "4.8",
    "reviews": "79 Reviews",
    "description": "A sturdy overshirt with twin chest pockets and a boxy cut. Wear it as a light jacket or a heavyweight shirt.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Brushed cotton twill · Relaxed fit · Twin chest pockets · Button-front closure",
    "materialsAndCare": "Constructed from structured, mid-weight woven cotton and wool-blend suiting with clean interior finishing. Dry clean recommended or gentle cold spot clean to preserve tailoring.",
    "sizeAndFit": "Considered relaxed tailoring with soft shoulder structure that layers easily over knitwear and tees. Fits true to size; size down if you prefer a closer architectural fit.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/7tS6AYf9iTa6yHDj03yo2pRu5hU.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan"
    ]
  },
  {
    "slug": "essential-heavyweight-tee",
    "name": "Essential Heavyweight Tee",
    "gender": "men",
    "eyebrow": "MEN’S T-SHIRTS",
    "category": "Men’s T-Shirts",
    "breadcrumbCategory": "T-Shirts",
    "price": 45,
    "priceFormatted": "$45",
    "rating": "4.9",
    "reviews": "238 Reviews",
    "description": "A dense, heavyweight tee with a structured drape and a tight ribbed collar. Holds its shape wash after wash.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "280gsm cotton · Regular fit · Ribbed crew neck · Side-seamed construction",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/2n0RGHFnHX2GuZOS1lgc2FG4hg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "relaxed-oxford-shirt",
    "name": "Relaxed Oxford Shirt",
    "gender": "men",
    "eyebrow": "MEN’S SHIRTS",
    "category": "Men’s Shirts",
    "breadcrumbCategory": "Shirts",
    "price": 78,
    "priceFormatted": "$78",
    "rating": "4.8",
    "reviews": "114 Reviews",
    "description": "A soft Oxford cloth shirt with a button-down collar and a relaxed fit. Smart enough for the office and easy enough for the weekend.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Cotton Oxford cloth · Relaxed fit · Button-down collar · Box pleat back",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/aQNPQtpiUde2Y9FAnY36ldfWZY.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "everyday-straight-trousers",
    "name": "Everyday Straight Trousers",
    "gender": "men",
    "eyebrow": "MEN’S TROUSERS",
    "category": "Men’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 98,
    "priceFormatted": "$98",
    "rating": "4.8",
    "reviews": "96 Reviews",
    "description": "Clean straight trousers in a smooth cotton twill with a slight stretch. A reliable pair for every day of the week.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Stretch cotton twill · Straight leg · Flat front · Hidden coin pocket",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/gtcef9hw2f3psJrlVbmTgyNYgi0.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "minimal-knit-sweater",
    "name": "Minimal Knit Sweater",
    "gender": "men",
    "eyebrow": "MEN’S KNITWEAR",
    "category": "Men’s Knitwear",
    "breadcrumbCategory": "Knitwear",
    "price": 120,
    "priceFormatted": "$120",
    "rating": "4.9",
    "reviews": "71 Reviews",
    "description": "A ribbed sweater with a relaxed crew neck and a slightly longer body. Quietly textured and made to be layered.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Wool and cotton blend · Regular fit · Ribbed texture · Dropped shoulder",
    "materialsAndCare": "Crafted from a soft, breathable fine-gauge knit blend designed to hold its shape wear after wear. Hand wash cold or dry clean gently. Reshape and lay flat to dry away from direct heat.",
    "sizeAndFit": "Relaxed, layer-friendly silhouette designed to drape cleanly over tees and shirting. Fits true to size — take your usual size for an effortless everyday fit, or size down for a closer look.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/LZGsLAGq1SjfwQiqSehQyLCNlCg.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "modern-overshirt",
    "name": "Modern Overshirt",
    "gender": "men",
    "eyebrow": "MEN’S OUTERWEAR",
    "category": "Men’s Outerwear",
    "breadcrumbCategory": "Outerwear",
    "price": 110,
    "priceFormatted": "$110",
    "rating": "4.8",
    "reviews": "62 Reviews",
    "description": "A clean-lined overshirt with concealed snaps and a soft brushed finish. The in-between layer for changing weather.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Brushed cotton · Relaxed fit · Concealed snap front · Patch pockets",
    "materialsAndCare": "Constructed from structured, mid-weight woven cotton and wool-blend suiting with clean interior finishing. Dry clean recommended or gentle cold spot clean to preserve tailoring.",
    "sizeAndFit": "Considered relaxed tailoring with soft shoulder structure that layers easily over knitwear and tees. Fits true to size; size down if you prefer a closer architectural fit.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/nhH1BFJFUtedDhN9xabm9RspNQ.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "classic-denim-jeans",
    "name": "Classic Denim Jeans",
    "gender": "men",
    "eyebrow": "MEN’S TROUSERS",
    "category": "Men’s Trousers",
    "breadcrumbCategory": "Trousers",
    "price": 105,
    "priceFormatted": "$105",
    "rating": "4.8",
    "reviews": "158 Reviews",
    "description": "A classic five-pocket jean with a straight leg and a comfortable mid-rise. Rigid at first, perfectly yours after a few wears.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Organic cotton denim · Straight leg · Five-pocket design · Button fly",
    "materialsAndCare": "Tailored from mid-weight cotton twill and natural fibers chosen for structure, drape, and lasting comfort. Machine wash cold inside out and hang to dry; warm iron if desired.",
    "sizeAndFit": "Clean, modern leg with balanced rise and easy movement through the hip and thigh. Fits true to size across waist measurements; check our Size Guide for exact waist and inseam details.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/GrCvUDafxB96wLwpFMS8lsDbx0.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "relaxed-linen-shirt-for-men",
    "name": "Relaxed Linen Shirt for Men",
    "gender": "men",
    "eyebrow": "MEN’S SHIRTS",
    "category": "Men’s Shirts",
    "breadcrumbCategory": "Shirts",
    "price": 85,
    "priceFormatted": "$85",
    "rating": "4.9",
    "reviews": "104 Reviews",
    "description": "A breathable linen shirt with a relaxed fit and a band collar. Easy, cool, and made for long summer days.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "European flax linen · Relaxed fit · Band collar · Curved hem",
    "materialsAndCare": "Woven from 100% breathable European flax linen that softens naturally with every wash. Machine wash cold on a gentle cycle with similar neutral tones. Line dry and steam lightly while damp.",
    "sizeAndFit": "Easy, airy silhouette with gentle movement through the body. Fits true to size — designed for relaxed everyday comfort from warm mornings to late evenings.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/0AjJ6WrCqwbWW3H5HxcSy23NksA.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  },
  {
    "slug": "everyday-cotton-hoodie",
    "name": "Everyday Cotton Hoodie",
    "gender": "men",
    "eyebrow": "MEN’S T-SHIRTS",
    "category": "Men’s T-Shirts",
    "breadcrumbCategory": "T-Shirts",
    "price": 88,
    "priceFormatted": "$88",
    "rating": "4.8",
    "reviews": "147 Reviews",
    "description": "A loopback cotton hoodie with a structured hood and clean, unbranded finish. Comfort that still looks put together.",
    "colors": [
      "Ivory",
      "Black",
      "Sand",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "productInfo": "Loopback cotton · Relaxed fit · Double-layer hood · Ribbed cuffs and hem",
    "materialsAndCare": "Made from 100% combed long-staple cotton selected for a smooth hand feel, natural breathability, and lasting recovery. Machine wash cold with like colors and tumble dry low or line dry.",
    "sizeAndFit": "Relaxed everyday fit with balanced shoulder and body proportions. Fits true to size — choose your normal size for the intended MODÉRANE drape.",
    "shippingAndReturns": "Complimentary standard shipping on orders over $100, with delivery in 3–5 business days. Returns are easy within 30 days of delivery for unworn pieces in their original condition.",
    "image": "/images/ref/NObO7r8ykjVDNbuPUpEmgD5k.jpg",
    "relatedSlugs": [
      "essential-cotton-tee",
      "relaxed-linen-trousers",
      "minimal-knit-cardigan",
      "everyday-overshirt"
    ]
  }
];

export const CURATED_HOME_SLUGS = [
  "the-everyday-oversized-shirt",
  "essential-relaxed-trousers",
  "the-classic-knit-sweater",
  "modern-cotton-tee",
];

export const BEST_SELLER_SLUGS = [
  "essential-ribbed-tank",
  "relaxed-linen-shirt",
  "everyday-straight-leg-pants",
  "minimal-wool-cardigan",
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByGender(gender: "women" | "men"): Product[] {
  return PRODUCTS.filter((p) => p.gender === gender);
}

export function getRelatedProducts(product: Product): Product[] {
  const mapped = product.relatedSlugs
    .map((sl) => getProductBySlug(sl))
    .filter((p): p is Product => Boolean(p));
  if (mapped.length >= 4) return mapped.slice(0, 4);
  const fallback = PRODUCTS.filter(
    (p) => p.slug !== product.slug && !mapped.some((m) => m.slug === p.slug)
  );
  return [...mapped, ...fallback].slice(0, 4);
}
