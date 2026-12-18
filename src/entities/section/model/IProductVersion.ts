import type IProduct from "./IProduct";

export default interface IProductVersion {
  id: string,
  color?: string,
  titleAddon?: string,
  descriptionAddon?: string,
  price: number,
  stock: number,
  imgUrl: string,
  product?: IProduct,
}
