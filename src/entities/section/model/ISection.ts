import type IProduct from "./IProduct";
import type IPagination from "../../pagination/model/IPagination";

export default interface ISection{
  id:string,
  slug:string,
  title:string,
  description:string,
  products: IProduct[],
  pagination?: IPagination,
}
