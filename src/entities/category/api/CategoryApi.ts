import type ICategory from "../model/ICategory";

export default class CategoryApi {

  static getAll(): Promise<ICategory[]> //Promise - обьект задачи 
  {
    return new Promise<ICategory[]>((resolve, reject) => {
      setTimeout(() => { }, 1000)
    });
  }
}

const categories: ICategory[] = [
  {
    title: "Explore electronics deals",
    items: [
      {
        imageUrl: "/electronics.jpg",
        subtitle: "Laptops",
        href: "",
      },
      {
        imageUrl: "/fashion.jpg",
        subtitle: "Fashion",
        href: "",
      },

      {
        imageUrl: "/homeS.jpg",
        subtitle: "Home",
        href: "",
      },
      {
        imageUrl: "/toys.jpg",
        subtitle: "Toys",
        href: "",
      },
    ],
  },
];