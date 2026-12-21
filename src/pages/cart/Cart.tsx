import { useContext, useState } from "react"
import AppContext from "../../features/context/lib/AppContext"
import "./ui/Cart.css"
import type ICartItem from "../../entities/cart/model/ICartItem";
import CartService from "../../entities/cart/lib/CartService";
import type ICart from "../../entities/cart/model/ICart";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import { Link } from "react-router-dom";
export default function Cart() {
  const { activeCart, setActiveCart, addToast, user } = useContext(AppContext)
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const decClick = (ci: ICartItem) => {
    if (ci.quantity <= 1) return;
    let newCart = { ...activeCart }//clone
    newCart.items.find(item => item.id == ci.id)!.quantity--;
    CartService.calcPrices(newCart);
    setActiveCart(newCart);
  };

  const incClick = (ci: ICartItem) => {
    if (ci.quantity >= ci.productVersion.stock) return;
    let newCart = { ...activeCart }; // clone
    newCart.items.find(item => item.id == ci.id)!.quantity++;
    CartService.calcPrices(newCart);
    setActiveCart(newCart);
  };

  const delClick = (ci: ICartItem) => {
    if (!confirm("Do you really want to delete this item?")) return;

    const newCart: ICart = {
      ...activeCart,
      items: activeCart.items.filter(item => item.id !== ci.id),
    };

    CartService.calcPrices(newCart);
    setActiveCart(newCart);
  };

  //new
  const showToast = (message: string) => {
    addToast({
      id: undefined,
      message,
      interval: 3,
      isUrgent: false,
    });
  };

  const checkOutClick = () => {
    if (activeCart.items.length === 0) {
      showToast("Your cart is empty");
      return;
    }

    showToast("Your order is being processed");
    setActiveCart(CartService.emptyCart);
  };
  //

  const fullPrice = activeCart.items.reduce(
    (acc, ci) => acc + ci.quantity * ci.productVersion.price, 0
  )
  const itemsCount = activeCart.items.reduce((count, ci) => count + ci.quantity, 0);
  const discountPrice = fullPrice - activeCart.price;
  const deliveryPrice = itemsCount * 50;
  const isFreeDelivery = activeCart.price > 5000;
  const totalPrice = activeCart.price + (isFreeDelivery ? 0 : deliveryPrice);
  const cleanPhone = phone.replace(/[\s()-]/g, "");
  const isPhoneValid = /^(\+380\d{9}|0\d{9})$/.test(cleanPhone);
  const isCustomerFormValid =
    customerName.trim() !== "" && isPhoneValid && address.trim() !== "";
  const canPlaceOrder = Boolean(user) || isCustomerFormValid;

  const placeOrderClick = () => {
    if (!canPlaceOrder) return;
    checkOutClick();
  };

  return <>
    <h1>CheckOut</h1>

    {activeCart.items.length === 0 ? (
      <>
        <h2>Ви поки що не додали товарів до кошику</h2>
        <Link to="/">Перейти до покупок</Link>
      </>
    ) : <div className="cart-page-container">
      <div className="cart-content">
        <div className="cart-content-title">
          <div className="cart-col-1">Product</div>
          <div className="cart-col-2">Details</div>
          <div className="cart-col-3">Price (uah)</div>
          <div className="cart-col-4">Count</div>
          <div className="cart-col-5">Price</div>
          <div className="cart-col-6"></div>
        </div>
        {activeCart.items.map(ci => <div key={ci.id} className="cart-item-row">
          <div className="cart-col-1">
            <img src={ci.productVersion.imgUrl} alt={ci.id} />
          </div>
          <div className="cart-col-2">
            <h3>{ci.productVersion.product?.title} {ci.productVersion.titleAddon}</h3>
            <p>{ci.productVersion.product?.description} {ci.productVersion.descriptionAddon}</p>
          </div>
          <div className="cart-col-3">
            {ci.productVersion.price}
          </div>
          <div className="cart-col-4">
            <div onClick={() => decClick(ci)} className={"quantity-button quantity-button-" + (ci.quantity <= 1 ? "disabled" : "enabled")}>-</div>
            <div className="quantity">{ci.quantity}</div>
            <div onClick={() => incClick(ci)} className={"quantity-button quantity-button-" + (ci.quantity >= ci.productVersion.stock ? "disabled" : "enabled")}>+</div>
          </div>
          <div className="cart-col-5">{(ci.price < ci.productVersion.price * ci.quantity)
            && <s className="strike-price">{ci.productVersion.price * ci.quantity}</s>}
            {ci.price}</div>
          <div onClick={() => delClick(ci)} className="cart-col-6"><span title="delete item" className="material-symbols-outlined remove-cart-item">
            delete
          </span></div>
        </div>)}
      </div>


      <div className="cart-summary">
        <h2>Order summary</h2>
        <div className="cart-summary-row cart-summary-subtotal">
          <span>Products:</span>
          <span>{fullPrice} грн</span>
        </div>
        <div className="cart-summary-row cart-summary-discount">
          <span>Discount:</span>
          <span>{discountPrice} грн</span>
        </div>
        <div className="cart-summary-row cart-summary-delivery">
          <span>Delivery ({itemsCount} items):</span>
          <span>
            {isFreeDelivery && <s className="cart-summary-old-price">{deliveryPrice} грн</s>}
            {isFreeDelivery ? "Free" : `${deliveryPrice} грн`}
          </span>
        </div>
        <div className="cart-summary-row cart-summary-price">
          <span>Total:</span>
          <span>{totalPrice} грн</span>
        </div>
        {!user && (
          <div className="cart-customer-form">
            <h3>Customer details</h3>
            <input
              type="text"
              placeholder="Full name"
              value={customerName}
              onChange={event => setCustomerName(event.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={event => setPhone(event.target.value)}
            />
            {phone && !isPhoneValid && (
              <small className="cart-form-error">Enter a valid phone number</small>
            )}
            <input
              type="text"
              placeholder="Delivery address"
              value={address}
              onChange={event => setAddress(event.target.value)}
            />
            <Link to="/auth">Sign in</Link>
          </div>
        )}
        <SiteButton
          action={placeOrderClick}
          title="Place order"
          buttonType={canPlaceOrder ? ButtonTypes.primary : ButtonTypes.disabled}
          disabled={!canPlaceOrder}
        />
      </div>

      {/* <p>Items: {activeCart.items.reduce((count, item) => count + item.quantity, 0)}</p>
          <p>Total: {activeCart.price} UAH</p> */}

    </div>}
  </>
}
/*
Кошик споживача взаємодія користувача та товарів 
2 режими работи з кошиком
-- авторизованний з взаємодіеє. з Api
-- неавторизованний зі збереженням локально 

User <>-->   Cart <>-->  CartItem  --->   ProductVersion 
-- Ассоциация	- Объекты связаны или используют друг друга	      Студент записан на курс
-- Агрегация - Один объект содержит другие, но они могут существовать отдельно	        Команда и игроки: команда распалась, игроки остались
-- Композиция	- Один объект владеет частями, которые обычно не существуют отдельно от него	        Заказ и его позиции: удалили заказ — его позиции тоже удаляются

Cart {              | CartItem {
                    |   id 
                    |   cartId 
                    |   productVersion
                    |   quantity
                    |   price
                    | }
  id                |
   userId
   openedAt
   closedAt
   closedStatus
   price
   discount
}

*/
