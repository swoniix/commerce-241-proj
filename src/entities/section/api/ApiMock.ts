import type ISection from "../model/ISection";

const sections: ISection[] = [
  {
    id: "Care",
    slug: "bodycare",
    title: "Bodycare",
    description: "Care",
    products: [
      {
        id: "shower-gel",
        imageUrl: "/showergel.webp",
        title: "eos Shea Better Body Lotion- Vanilla Cashmere, 24-Hour Moisture, 16 fl oz",
        description: "Natural Shea Butter & Oil, Whipped Vanilla & Caramel, Lasting Hydration, 100% Vegan & Cruelty-Free, Apply to Dry Skin",
        rating: 4.7,
        ratingCnt: 93400,
        salesCnt: 98722,
        versions: [
          {
            id: "shower-gel-standard",
            titleAddon: "Standard",
            imgUrl: "/showergel.webp",
            price: 420,
            stock: 25,
          }
        ]
      },
      {
        id: "oil",
        imageUrl: "/oil.jpg",
        title: "eos Cashmere Whipped Oil Body Butter- Vanilla, Moisturizing Formula, 10 oz",
        description: "Blend of Shea, Cocoa & Argan Butters, 72 Hours of Deep Moisture, Smooth and Velvety Finish, 100% Vegan & Cruelty-Free",
        rating: 4.8,
        ratingCnt: 6100,
        salesCnt: 6900,
        versions: [
          {
            id: "oil",
            titleAddon: "Vanilla Cashmere",
            color: "#a8d3f2",
            imgUrl: "/oil.jpg",
            price: 280,
            stock: 12,
          },
          {
            id: "oilP",
            titleAddon: "Fresh & Cozy",
            color: "#f2a8bb",
            imgUrl: "/oilP.jpg",
            price: 250,
            stock: 12,
          },
          {
            id: "oilG",
            titleAddon: "Pistachio",
            color: "#a1cda0",
            imgUrl: "/oilG.jpg",
            price: 250,
            stock: 5,
          }
        ]
      },
      {
        id: "scrub",
        imageUrl: "/scrub.webp",
        title: "Dove Exfoliating Body Scrub, Brown Sugar & Coconut Butter, 15 oz",
        description: "For gentle exfoliation, buffs away dead skin while moisturizing cream leaves skin soft, smooth and radiant.",
        rating: 4.6,
        ratingCnt: 5100,
        salesCnt: 20000,
        versions: [
          {
            id: "scrub-standard",
            titleAddon: "15 oz",
            imgUrl: "/scrub.webp",
            price: 450,
            stock: 22,
          }
        ]
      },
      {
        id: "scrubTH",
        imageUrl: "/scrubTH.webp",
        title: "Tree Hut Vanilla Body Scrub, Exfoliating Sugar Scrub, Vegan, 18 Oz",
        description: "Exfoliating & Nourishing with Shea Butter & Essential Oils, Body Exfoliator for All Skin Types, Self Care Gifts for Women",
        rating: 5,
        ratingCnt: 8200,
        salesCnt: 1200,
        versions: [
          {
            id: "scrubTH",
            titleAddon: "18 oz",
            imgUrl: "/scrubTH.webp",
            price: 850,
            stock: 67,
          }
        ]
      },
      {
        id: "brush",
        imageUrl: "/brush.jpg",
        title: "EcoTools Dry Body Brush for Dry Brushing, Smooth Skin, 1 Count",
        description: "Soft, Glowing Skin, Body Scrub Brush, Leg exfoliator, Travel Size, Bamboo Handle",
        rating: 3.2,
        ratingCnt: 1200,
        salesCnt: 900,
        versions: [
          {
            id: "brush",
            color: "grey",
            titleAddon: "No color",
            imgUrl: "/brush.jpg",
            price: 150,
            stock: 900,
          },
          {
            id: "brush2",
            color: "#a8d3f2",
            titleAddon: "blue",
            imgUrl: "/brushBl.jpg",
            price: 170,
            stock: 67,
          }
        ]
      },
    ],
  },
  {
    id: "fCare",
    slug: "facecream",
    title: "FaceCare",
    description: "fCare",
    products: [
      {
        id: "mask",
        imageUrl: "/mask.webp",
        title: "BIODANCE Bio-Collagen Real Deep Mask for Hydrating & Plumping (4ea)",
        description: "Overnight Hydrogel Hydrating Face Masks, Glass Skin, Gifts for Women, Travel Essentials, Stocking Stuffers, Korean Skin Care",
        rating: 4.5,
        ratingCnt: 53400,
        salesCnt: 1000000,
        versions: [
          {
            id: "maskPink",
            titleAddon: "pink",
            color: "#f2a8bb",
            imgUrl: "/mask.webp",
            price: 560,
            stock: 20
          },
          {
            id: "maskBlue",
            titleAddon: "Blue",
            color: "#8ea5e1",
            imgUrl: "/maskB.jpg",
            price: 560,
            stock: 20
          },
          {
            id: "maskPurple",
            titleAddon: "Purple",
            color: "#af69c0",
            imgUrl: "/maskP.jpg",
            price: 560,
            stock: 26,
          }
        ]
      },
      {
        id: "cream",
        imageUrl: "/cream.png",
        title: "Dr.Althea 345 Relief Cream, 0.50 Fl Oz (Ver.2 - Pack of 1)",
        description: "PDRN, Hyaluronic Acid for Instant Hydration, Blemish, Post-Acne Vegan Face Moisturizer with Centella, Non-comedogenic",
        rating: 4.6,
        ratingCnt: 25900,
        salesCnt: 30000,
        versions: [
          {
            id: "cream-standard",
            titleAddon: "0.50 fl oz",
            imgUrl: "/cream.png",
            price: 250,
            stock: 30,
          }
        ]
      },
      {
        id: "serum",
        imageUrl: "/serum.webp",
        title: "EQQUALBERRY NAD+ Peptide Boosting Facial Serum, 1.01 fl oz",
        description: "Anti-Aging Serum for Sagging & Crepey Skin, Firming & Lifting for Face, Neck & Hands, NAD+, 14 Peptides, Korean Skincare",
        rating: 4.6,
        ratingCnt: 5100,
        salesCnt: 20000,
        versions: [
          {
            id: "serum-standard",
            titleAddon: "1.01 fl oz",
            imgUrl: "/serum.webp",
            price: 980,
            stock: 16,
          }
        ]
      },
    ]

  },
  {

    id: "EyeCare",
    slug: "patches",
    title: "EyeCare",
    description: "EyeCare",
    products: [
      {
        id: "pathes",
        imageUrl: "/patches.webp",
        title: "BIODANCE Hydrogel Eye Patches for Under Eye, Collagen Peptide (60 Count)",
        description: "Under Eye Patches for Wrinkles, Smile Line Patches, Depuffing Eye Mask, Stocking Stuffers, Gifts for Women, Korean Skin Care",
        rating: 4.6,
        ratingCnt: 6900,
        salesCnt: 67676,
        versions: [
          {
            id: "patches-standard",
            titleAddon: "60 Count",
            imgUrl: "/patches.webp",
            price: 790,
            stock: 18,
          }
        ]
      },
      {
        id: "pathes2",
        imageUrl: "/patW.jpg",
        title: "Abib Vegan Collagen Eye Patches for Wrinkles & Fine Line with Jericho Rose Jelly & Peptides, 60 Count, Korean Skin Care",
        description: "",
        rating: 4.6,
        ratingCnt: 4500,
        salesCnt: 6676,
        versions: [
          {
            id: "pW",
            color: "#f2e0ca",
            titleAddon: "7 options",
            imgUrl: "/patW.jpg",
            price: 990,
            stock: 1200,
          },
          {
            id: "pP",
            color: "#f599bb",
            titleAddon: "2 options",
            imgUrl: "/patP.jpg",
            price: 990,
            stock: 1200,
          },
          {
            id: "pOr",
            color: "#f49760",
            titleAddon: "4 options",
            imgUrl: "/patOr.jpg",
            price: 990,
            stock: 1200,
          }
        ]
      },
      {
        id: "pathes3",
        imageUrl: "/pGS.jpg",
        title: "grace & stella Award Winning Eye Patches for Women",
        description: "For Dark Circles, Puffy Eyes & Bags - Stocking Stuffers for Women, Gifts for Women, Gifts for Mom - Vegan",
        rating: 3.6,
        ratingCnt: 8900,
        salesCnt: 2303,
        versions: [
          {
            id: "pGS1",
            color: "#fec887",
            titleAddon: "Gold",
            imgUrl: "/pGS.jpg",
            price: 290,
            stock: 2400,
          },
          {
            id: "pGS2",
            color: "#99d8f5",
            titleAddon: "Blue",
            imgUrl: "/pGSBl.jpg",
            price: 290,
            stock: 1200,
          },
          {
            id: "pGS3",
            color: "#f08bbc",
            titleAddon: "Pink",
            imgUrl: "/pGSP.jpg",
            price: 290,
            stock: 3200,
          }
        ]
      },
      {
        id: "pathes4",
        imageUrl: "/pL.jpg",
        title: "+ Lux Unfiltered - Iced Latte Cooling Under Eye Patches - Eye Masks",
        description: "Caffeine, Niacinamide & Hyaluronic Acid Eye Mask (5 Pairs) - Depuffs, Brightens Dark Circles, Hydrates - Vegan, Cruelty-Free",
        rating: 4,
        ratingCnt: 6900,
        salesCnt: 67676,
        versions: [
          {
            id: "pL",
            titleAddon: "5 Count in 1 Pack",
            imgUrl: "/pL.jpg",
            price: 530,
            stock: 9000,
          }
        ]
      },
    ]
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
        slug: "HP-14",
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop1.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "green",
            titleAddon: "green",
            imgUrl: "/laptop_green.jpg",
            price: 12000,
            stock: 26,
          },
        ]
      },
      {
        id: "laptop2",
        imageUrl: "/laptop2.webp",
        title: "ASUS ROG Strix G16 (2025) Gaming Laptop, 16” FHD+ 16:10 165Hz/3ms, NVIDIA® GeForce RTX™ 5060, Intel® Core™ i7 Processor 14650HX, 16GB DDR5, 1TB Gen 4 SSD, Wi-Fi 7, Windows 11 Home, G615JMR-AS74",
        description: "",
        rating: 4.4,
        ratingCnt: 800,
        salesCnt: 4600,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop2.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            imgUrl: "/laptop2.webp",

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
            imgUrl: "/mac1.webp",
            price: 24000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            color: "#222222",
            imgUrl: "/mac1.webp",
            price: 25000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop4",
        imageUrl: "/laptop2.webp",
        title: "HP 14'' Laptop, Intel N150,256GB Storage(128GB+128GB SSD),1TB Cloud Storage",
        description: "1 Year Office 365, 2027 Edition, Copilot AI PC for Student & Office, Wi-Fi 6, Long Battery Life, Lightweight, Windows 11 Home",
        rating: 4.9,
        ratingCnt: 18,
        salesCnt: 5000,
        slug: "HP-14",
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop1.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "green",
            titleAddon: "green",
            imgUrl: "/laptop_green.jpg",
            price: 12000,
            stock: 26,
          },
        ]
      },
      {
        id: "laptop5",
        imageUrl: "/laptop1.webp",
        title: "ASUS ROG Strix G16 (2025) Gaming Laptop, 16” FHD+ 16:10 165Hz/3ms, NVIDIA® GeForce RTX™ 5060, Intel® Core™ i7 Processor 14650HX, 16GB DDR5, 1TB Gen 4 SSD, Wi-Fi 7, Windows 11 Home, G615JMR-AS74",
        description: "",
        rating: 4.4,
        ratingCnt: 800,
        salesCnt: 4600,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop2.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            imgUrl: "/laptop2.webp",

            price: 16000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop6",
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
            imgUrl: "/mac1.webp",
            price: 24000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            color: "#222222",
            imgUrl: "/mac1.webp",
            price: 25000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop7",
        imageUrl: "/laptop1.webp",
        title: "HP 14'' Laptop, Intel N150,256GB Storage(128GB+128GB SSD),1TB Cloud Storage",
        description: "1 Year Office 365, 2027 Edition, Copilot AI PC for Student & Office, Wi-Fi 6, Long Battery Life, Lightweight, Windows 11 Home",
        rating: 4.9,
        ratingCnt: 18,
        salesCnt: 5000,
        slug: "HP-14",
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop1.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "green",
            titleAddon: "green",
            imgUrl: "/laptop_green.jpg",
            price: 12000,
            stock: 26,
          },
        ]
      },
      {
        id: "laptop8",
        imageUrl: "/laptop2.webp",
        title: "ASUS ROG Strix G16 (2025) Gaming Laptop, 16” FHD+ 16:10 165Hz/3ms, NVIDIA® GeForce RTX™ 5060, Intel® Core™ i7 Processor 14650HX, 16GB DDR5, 1TB Gen 4 SSD, Wi-Fi 7, Windows 11 Home, G615JMR-AS74",
        description: "",
        rating: 4.4,
        ratingCnt: 800,
        salesCnt: 4600,
        versions: [
          {
            id: "silver",
            titleAddon: "silver",
            imgUrl: "/laptop2.webp",
            price: 16000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            imgUrl: "/laptop2.webp",

            price: 16000,
            stock: 26,
          }
        ]
      },
      {
        id: "laptop9",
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
            imgUrl: "/mac1.webp",
            price: 24000,
            stock: 48
          },
          {
            id: "black",
            titleAddon: "black",
            color: "#222222",
            imgUrl: "/mac1.webp",
            price: 25000,
            stock: 26,
          }
        ]
      }
    ]
  },
]

export default sections;
