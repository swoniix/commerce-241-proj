import type ICategory from "../model/ICategory";

export default class CategoryApi {
  static getAll(): Promise<ICategory[]> { // Promise - объект задачи
    return new Promise<ICategory[]>((resolve) => {
      setTimeout(() => {
        resolve(categories);
      }, 1000);
    });
  }
}

const categories: ICategory[] = [
  {
    id: "1",
    title: "Explore electronics deals",
    items: [
      {
        id: "elec",
        imageUrl: "/electronics.jpg",
        subtitle: "Laptops",
        href: "laptop",
      },
      {
        id: "fash",
        imageUrl: "/fashion.jpg",
        subtitle: "Fashion",
        href: "fashion",
      },
      {
        id: "home",
        imageUrl: "/homeS.jpg",
        subtitle: "Home",
        href: "home",
      },
      {
        id: "toys",
        imageUrl: "/toys.jpg",
        subtitle: "Toys",
        href: "toys",
      },
    ],
  },
  {
    id: "2",
    title: "Deck the house with style",
    items: [
      {
        id: "tree",
        imageUrl: "/tree.jpg",
        subtitle: "Trees",
        href: "trees",
      },
      {
        id: "cookie",
        imageUrl: "/cook.jpg",
        subtitle: "Cookie jars",
        href: "cookie-jars",
      },
      {
        id: "sock",
        imageUrl: "/socks.jpg",
        subtitle: "Stockings",
        href: "stockings",
      },
      {
        id: "venok",
        imageUrl: "/venok.jpg",
        subtitle: "Lights and candles",
        href: "lights-candles",
      },
    ],
  },
  {
    id: "3",
    title: "Beauty and personal care",
    items: [
      {
        id: "mask",
        imageUrl: "/mask.webp",
        subtitle: "Masks",
        href: "mask",
      },
      {
        id: "showergel",
        imageUrl: "/public/showergel.webp",
        subtitle: "Bodycare",
        href: "bodycare",
      },
      {
        id: "patches",
        imageUrl: "/patches.webp",
        subtitle: "EyeCare",
        href: "patches",
      },
      {
        id: "cream",
        imageUrl: "/public/cream.png",
        subtitle: "FaceCare",
        href: "facecream",
      },
    ],
  },
];