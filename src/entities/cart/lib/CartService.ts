import type ICart from "../model/ICart";

export default class CartService {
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
