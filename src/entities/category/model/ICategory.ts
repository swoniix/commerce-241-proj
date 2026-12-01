import type ICategoryItem from "./ICategoryItem";

export default interface ICategory {
  id:string,
  title: string;
  items: ICategoryItem[];
}

//у TS інтерфейси вікиристовуються для визначення структурі обʼєктів класів або функцій 
// Моделі даних - класи інтервейси