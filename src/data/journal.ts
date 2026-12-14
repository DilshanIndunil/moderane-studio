export interface JournalSection {
  heading: string;
  body: string;
}

export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  lead: string;
  sections: JournalSection[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    "slug": "the-art-of-building-a-timeless-wardrobe",
    "category": "STYLE GUIDE",
    "title": "The Art of Building a Timeless Wardrobe",
    "subtitle": "A thoughtful wardrobe doesn’t need endless options. It needs the right essentials.",
    "excerpt": "A thoughtful wardrobe starts with fewer, better choices. Discover how to build a collection of essentials that work together effortlessly.",
    "author": "MODÉRANE Editorial Team",
    "date": "November 12, 2026",
    "readTime": "5 Min Read",
    "featured": true,
    "image": "/images/ref/FGXOMdgYYM9SCls45KCrfZK9DYo.jpg",
    "lead": "A timeless wardrobe is built on intention. Instead of collecting pieces that only work for a moment, focus on clothing that feels natural, versatile, and easy to wear. The goal isn’t to own more. It’s to make better choices.",
    "sections": [
      {
        "heading": "01. Start With the Essentials",
        "body": "Build your wardrobe around pieces you naturally reach for. A well-fitted shirt, comfortable trousers, a versatile jacket, and everyday basics create a strong foundation."
      },
      {
        "heading": "02. Choose Versatile Colors",
        "body": "Neutral colors make styling easier. Shades like ivory, black, beige, grey, and navy work beautifully together and create endless combinations."
      },
      {
        "heading": "03. Prioritize Fit and Comfort",
        "body": "The best outfit is one that feels as good as it looks. Pay attention to proportions, fabric, and how each piece moves with you."
      },
      {
        "heading": "04. Focus on Quality",
        "body": "Consider the materials, construction, and details of each item. A thoughtful selection can make your wardrobe feel more complete."
      },
      {
        "heading": "05. Make It Personal",
        "body": "Timeless style doesn’t mean following strict rules. Add pieces that reflect your personality and make your wardrobe uniquely yours."
      },
      {
        "heading": "Conclusion",
        "body": "A considered wardrobe is an ongoing process. Start with the essentials, choose intentionally, and let your personal style evolve naturally."
      }
    ]
  },
  {
    "slug": "7-essentials-every-modern-wardrobe-needs",
    "category": "STYLE GUIDE",
    "title": "7 Essentials Every Modern Wardrobe Needs",
    "subtitle": "The foundational pieces that quietly do the most work.",
    "excerpt": "Discover the foundational pieces that make everyday styling easier and more versatile.",
    "author": "MODÉRANE Editorial Team",
    "date": "November 5, 2026",
    "readTime": "4 Min Read",
    "featured": false,
    "image": "/images/ref/GBl3NurnNGJ2FM6gxxG1oniTI.jpg",
    "lead": "Most great outfits are built on a handful of pieces you barely think about. They are not the statement items. They are the ones that make every statement item easier to wear.",
    "sections": [
      {
        "heading": "The Core Seven",
        "body": "A crisp white or ivory shirt. A soft, well-cut tee. Straight trousers in a neutral tone. A pair of dark, simple jeans. A knit you can layer. A relaxed blazer or overshirt. And a light outer layer for changing weather."
      },
      {
        "heading": "Why They Work",
        "body": "Each of these pieces pairs with the others. That means seven items can become dozens of outfits, and getting dressed stops being a daily puzzle."
      },
      {
        "heading": "Start Small",
        "body": "You don’t need all seven at once. Begin with the piece you miss most, buy it in the best quality you can, and build from there."
      }
    ]
  },
  {
    "slug": "why-minimal-style-never-goes-out-of-fashion",
    "category": "FASHION NOTES",
    "title": "Why Minimal Style Never Goes Out of Fashion",
    "subtitle": "Simplicity is not the absence of style. It is the most confident version of it.",
    "excerpt": "Explore the appeal of simplicity and why timeless design continues to inspire modern wardrobes.",
    "author": "MODÉRANE Editorial Team",
    "date": "October 28, 2026",
    "readTime": "6 Min Read",
    "featured": false,
    "image": "/images/ref/MQlOis0nxSY72MF2aB7LqH7Ow.jpg",
    "lead": "Trends move quickly, but clean lines and honest materials have a way of staying relevant. Minimal style lasts because it puts the person first and the clothing second.",
    "sections": [
      {
        "heading": "Less Visual Noise",
        "body": "When pieces are simple, attention shifts to fit, fabric, and the way you carry yourself. That is where real style lives."
      },
      {
        "heading": "Designed to Mix",
        "body": "Minimal pieces rarely compete with each other. A neutral knit works with tailored trousers on Monday and worn-in denim on Saturday."
      },
      {
        "heading": "A Calmer Way to Shop",
        "body": "Choosing fewer, better pieces leads to a wardrobe you trust. You spend less time deciding and more time living in what you own."
      }
    ]
  },
  {
    "slug": "finding-your-personal-style",
    "category": "LIFESTYLE",
    "title": "Finding Your Personal Style",
    "subtitle": "A wardrobe that feels like you starts with paying attention.",
    "excerpt": "Learn how to create a wardrobe that reflects your personality without following every trend.",
    "author": "MODÉRANE Editorial Team",
    "date": "October 21, 2026",
    "readTime": "5 Min Read",
    "featured": false,
    "image": "/images/ref/1Bq0ZzfIFZeZfPv5BYc82i1l10.jpg",
    "lead": "Personal style isn’t something you find in a single shopping trip. It is something you notice over time, in the pieces you keep returning to and the outfits that make you feel most at ease.",
    "sections": [
      {
        "heading": "Look at What You Wear Most",
        "body": "Your most-worn pieces tell you a lot. Notice their colors, shapes, and fabrics. That is your style speaking."
      },
      {
        "heading": "Edit Before You Add",
        "body": "Remove what no longer fits your life. Space makes it easier to see what is missing and what truly belongs."
      },
      {
        "heading": "Let It Evolve",
        "body": "Style changes as you do. Allow room for new ideas, but keep the foundation that already feels like home."
      }
    ]
  },
  {
    "slug": "how-to-style-neutral-colors",
    "category": "STYLE GUIDE",
    "title": "How to Style Neutral Colors",
    "subtitle": "Ivory, sand, grey, and black, and every way they work together.",
    "excerpt": "A practical guide to combining neutral tones and creating effortless everyday outfits.",
    "author": "MODÉRANE Editorial Team",
    "date": "October 14, 2026",
    "readTime": "4 Min Read",
    "featured": false,
    "image": "/images/ref/WTC1Fq4SG6lNU058fswMArLEDTQ.jpg",
    "lead": "Neutral colors are the quiet backbone of a modern wardrobe. They are easy to combine, but a few simple ideas make them look intentional rather than plain.",
    "sections": [
      {
        "heading": "Play With Tone",
        "body": "Pair light and dark neutrals for contrast, or keep everything within one tone for a soft, elevated look. Ivory with sand, grey with black, beige with brown."
      },
      {
        "heading": "Add Texture",
        "body": "When colors are calm, texture does the talking. Mix crisp cotton with soft knitwear, smooth twill with relaxed linen."
      },
      {
        "heading": "Finish With Proportion",
        "body": "A relaxed top with a straighter trouser, or a tailored layer over something loose. Balance keeps neutral outfits feeling fresh."
      }
    ]
  },
  {
    "slug": "the-beauty-of-everyday-essentials",
    "category": "FASHION NOTES",
    "title": "The Beauty of Everyday Essentials",
    "subtitle": "The pieces you wear most deserve the most care.",
    "excerpt": "A closer look at the pieces that make everyday dressing feel simple and considered.",
    "author": "MODÉRANE Editorial Team",
    "date": "October 7, 2026",
    "readTime": "3 Min Read",
    "featured": false,
    "image": "/images/ref/50Fv1dvVzukeAGE3Dc06rpI0CvI.jpg",
    "lead": "Everyday essentials rarely get the spotlight, yet they shape how we feel more than anything else we own. A tee that sits just right. Trousers that move with you. A knit that softens over the years.",
    "sections": [
      {
        "heading": "Made to Be Worn",
        "body": "We design essentials to be worn often. That means durable fabrics, considered seams, and fits that stay comfortable from morning to night."
      },
      {
        "heading": "Quietly Personal",
        "body": "The beauty of essentials is how they adapt. The same shirt looks different on everyone, and that is exactly the point."
      }
    ]
  },
  {
    "slug": "dressing-well-living-simply",
    "category": "LIFESTYLE",
    "title": "Dressing Well, Living Simply",
    "subtitle": "Thoughtful choices in your closet can bring calm to the rest of your day.",
    "excerpt": "Discover how thoughtful choices can bring more simplicity into your everyday routine.",
    "author": "MODÉRANE Editorial Team",
    "date": "September 30, 2026",
    "readTime": "5 Min Read",
    "featured": false,
    "image": "/images/ref/hbprlwWsBWHhS7zNWiLdM2XAiE.jpg",
    "lead": "Simplicity in your wardrobe has a way of spreading. When getting dressed is easy, mornings feel calmer and decisions feel lighter.",
    "sections": [
      {
        "heading": "Fewer Decisions",
        "body": "A curated wardrobe removes the daily negotiation. Everything works together, so every choice is a good one."
      },
      {
        "heading": "Care for What You Own",
        "body": "Washing gently, storing thoughtfully, and repairing when needed helps pieces last for years, not seasons."
      },
      {
        "heading": "Room for Joy",
        "body": "Living simply doesn’t mean living without expression. Keep the pieces that bring you joy and let the essentials support them."
      }
    ]
  }
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(currentSlug: string): JournalArticle[] {
  return JOURNAL_ARTICLES.filter((a) => a.slug !== currentSlug).slice(0, 3);
}
