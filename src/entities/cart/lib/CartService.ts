import type ICart from "../model/ICart";
import Base64 from "../../../shared/base64/Base64";
import type React from "react";
import type IProductVersion from "../../section/model/IProductVersion";

export default class CartService {
  cart: ICart;
  setCart: React.Dispatch<React.SetStateAction<ICart>>;
  constructor(cart: ICart, setCart: React.Dispatch<React.SetStateAction<ICart>>) {
    this.cart = cart;
    this.setCart = setCart
  }
  isInCart(pv: IProductVersion): boolean {
    return this.cart.items.some(item =>
      item.productVersion.id === pv.id &&
      item.productVersion.product?.id === pv.product?.id
    );
  }

  addProductVersion(pv: IProductVersion): boolean {
    if (this.isInCart(pv)) return false;
    const newCart: ICart = {
      ...this.cart,

      items: [
        ...this.cart.items,
        {
          id: Math.random().toString(),
          productId: pv.product?.id,
          productVersion: pv,
          quantity: 1,
          price: pv.price,
        }
      ]
    }
    CartService.calcPrices(newCart);
    this.setCart(newCart);
    return true;
  }

  static #cartKey: string = "cart-241";

  static saveLocal(cart: ICart): void {
    window.localStorage.setItem(
      CartService.#cartKey,
      Base64.encode(JSON.stringify(cart))
    );
  }

  static loadLocal(): ICart | undefined {
    let cart = window.localStorage.getItem(CartService.#cartKey);
    if (cart === null) return undefined;
    return JSON.parse(Base64.decode(cart));
  }

  static deleteLocal(): void {
    window.localStorage.removeItem(CartService.#cartKey);
  }

  static calcPrices(cart: ICart) {
    let cartPrice = 0;
    for (let ci of cart.items) {
      const unitPrice = ci.productVersion.price;
      const halfPriceItems = Math.floor(ci.quantity / 3);
      const ciPrice = unitPrice * ci.quantity - unitPrice * 0.5 * halfPriceItems;
      ci.price = ciPrice;
      cartPrice += ciPrice;
    }
    cart.price = cartPrice;
  }

  static get emptyCart(): ICart {
    return {
      id: "0",
      closedAt: null,
      openedAt: "",
      closeStatus: null,
      items: [],
      price: 0,
    };
  }
}
