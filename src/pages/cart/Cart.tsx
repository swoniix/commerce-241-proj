import { useContext } from "react"
import AppContext from "../../features/context/lib/AppContext"
import "./ui/Cart.css"
export default function Cart() {
  const { activeCart } = useContext(AppContext)
  return <>
    <h1>Basket</h1>
    {activeCart.items.length === 0
      ? <h2>Ви поки що не додали товарів до кошику</h2>
      : <div className="cart-page-container">
        <div className="cart-content">
          <div className="cart-content-title">
            <div className="cart-col-1">Product</div>
            <div className="cart-col-2">Details</div>
            <div className="cart-col-3">Price</div>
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
            <div className="cart-col-3">Price</div>
            <div className="cart-col-4">Count</div>
            <div className="cart-col-5">Price</div>
            <div className="cart-col-6"></div>
          </div>)}
        </div>
        <div className="cart-summary">
          <h2>Order summary</h2>
          <p>Items: {activeCart.items.reduce((count, item) => count + item.quantity, 0)}</p>
          <p>Total: {activeCart.price} UAH</p>
        </div>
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
