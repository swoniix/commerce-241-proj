import type ICart from "../model/ICart";
import Base64 from "../../../shared/base64/Base64";

export default class CartService {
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
