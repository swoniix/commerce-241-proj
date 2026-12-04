import type ISection from "../model/ISection";

export default class SectionApi {
  static getBySlug(slug: string): Promise<ISection> {
    return new Promise((resolve, reject) => {
      let section = sections.find(s => s.slug == slug);
      setTimeout(() => section
        ? resolve(section)
        : reject("slug not found: " + slug),
        600);
    });
  }
}

const sections: ISection[] = [
  {
    id: "Care",
    slug: "bodycare",
    title: "Facecare, Body, Hair..",
    description: "Care",
    products: [
      {
        id: "mask",
        imageUrl: "/mask.webp",
        title: "BIODANCE Bio-Collagen Real Deep Mask for Hydrating & Plumping (4ea)",
        description: "Overnight Hydrogel Hydrating..",
        rating: 4.5,
        ratingCnt: 53.400,
        salesCnt: 1000000,
        versions: [
          {
            id: "maskBlue",
            titleAddon: "Blue",
            color: "#8ea5e1",
            price: 560,
            stock: 20
          },
          {
            id: "maskPurple",
            titleAddon: "Purple",
            color: "#af69c0",
            price: 560,
            stock: 26,
          }
        ]
      },
      {
        id: "shower-gel",
        imageUrl: "/showergel.webp",
        title: "eos Shea Better Body Lotion- Vanilla Cashmere, 24-Hour Moisture, 16 fl oz",
        description: "Natural Shea Butter & Oil, Whipped Vanilla & Caramel, Lasting Hydration, 100% Vegan & Cruelty-Free, Apply to Dry Skin",
        rating: 4.7,
        ratingCnt: 93.400,
        salesCnt: 98722,
        versions: []
      },
      {
        id: "pathes",
        imageUrl: "/patches.webp",
        title: "BIODANCE Hydrogel Eye Patches for Under Eye, Collagen Peptide (60 Count)",
        description: "Under Eye Patches for Wrinkles, Smile Line Patches, Depuffing Eye Mask, Stocking Stuffers, Gifts for Women, Korean Skin Care",
        rating: 4.6,
        ratingCnt: 6.900,
        salesCnt: 67676,
        versions: []
      },
      {
        id: "cream",
        imageUrl: "/cream.png",
        title: "Dr.Althea 345 Relief Cream, 0.50 Fl Oz (Ver.2 - Pack of 1)",
        description: "PDRN, Hyaluronic Acid for Instant Hydration, Blemish, Post-Acne Vegan Face Moisturizer with Centella, Non-comedogenic",
        rating: 4.6,
        ratingCnt: 25.900,
        salesCnt: 30000,
        versions: []
      },
      {
        id: "scrub",
        imageUrl: "/scrub.webp",
        title: "Dove Exfoliating Body Scrub, Brown Sugar & Coconut Butter, 15 oz",
        description: "For gentle exfoliation, buffs away dead skin while moisturizing cream leaves skin soft, smooth and radiant.",
        rating: 4.6,
        ratingCnt: 5.100,
        salesCnt: 20000,
        versions: []
      },
      {
        id: "serum",
        imageUrl: "/serum.webp",
        title: "EQQUALBERRY NAD+ Peptide Boosting Facial Serum, 1.01 fl oz",
        description: "Anti-Aging Serum for Sagging & Crepey Skin, Firming & Lifting for Face, Neck & Hands, NAD+, 14 Peptides, Korean Skincare",
        rating: 4.6,
        ratingCnt: 5.100,
        salesCnt: 20000,
        versions: []
      },
    ],
  },
  {
    id: "Laptops",
    slug: "laptop",
    title: "Laptops",
    description: "Laptops and accessories",
    products: [
      {
        id: "laptop1",
        imageUrl: "/laptop1.webp",
        title: "HP 14'' Laptop, Intel N150,256GB Storage(128GB+128GB SSD),1TB Cloud Storage",
        description: "1 Year Office 365, 2027 Edition, Copilot AI PC for Student & Office, Wi-Fi 6, Long Battery Life, Lightweight, Windows 11 Home",
        rating: 4.9,
        ratingCnt: 18,
        salesCnt: 5000,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            price: 16000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",

            price: 16000,
            stock: 26,
          },
          {
            id: "black",
            titleAddon: "black",

            price: 17000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop2",
        imageUrl: "/laptop2.webp",
        title: "ASUS ROG Strix G16 (2025) Gaming Laptop, 16” FHD+ 16:10 165Hz/3ms, NVIDIA® GeForce RTX™ 5060, Intel® Core™ i7 Processor 14650HX, 16GB DDR5, 1TB Gen 4 SSD, Wi-Fi 7, Windows 11 Home, G615JMR-AS74",
        description: "",
        rating: 4.4,
        ratingCnt: 800,
        salesCnt: 4.600,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            price: 16000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",

            price: 16000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop3",
        imageUrl: "/mac1.webp",
        title: "Apple",
        description: "16-Inch MacBook Pro Laptop Early 2026 with M5 Max Chip, 18-Core CPU, 40-Core GPU, 128GB Unified Memory, 2TB SSD Storage, Standard Display, 140W USB-C Power Adapter (Silver, 16-inch)",
        rating: 5.0,
        ratingCnt: 1,
        salesCnt: 7,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            color: "#b1b1b1",
            price: 24000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            color: "#222222",
            price: 25000,
            stock: 26,
          }
        ]
      }
    ]
  },
]