import type IProductVersion from "../../section/model/IProductVersion";

export default interface ICartItem {
  id: string,
  productId?: string,
  productTitle?: string,
  productVersion: IProductVersion,
  quantity: number,
  price: number
}
