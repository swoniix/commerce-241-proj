import { useEffect, useState } from "react";

import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import CartService from "../../entities/cart/lib/CartService";
import type ICart from "../../entities/cart/model/ICart";
import Modal from "./Modal";
import type IModal from "../../features/toast/modal/model/IModal";


export default function App() {
  const [user, setUser] = useState<IUser | undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  const [cart, setCart] = useState<ICart>(CartService.emptyCart);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);
  const [modal, setModal] = useState<IModal>()


  const addToast = (toast: IToast): void => {
    if (toast.id) {
      toast.id = Math.random();
    }
    if (toast.isUrgent) {
      setToastQueue([toast, ...toastQueue,])
    }
    else {
      setToastQueue([...toastQueue, toast])
    }
  };

  // при запуску застосунку перевіряємо наявність збережених локальних 
  // даних та відновлюємо їх
  useEffect(() => {
    try {
      setUser(UserService.restoreLocal());
    }
    catch {
      UserService.deleteLocal();
    }

    //new
    try {
      setCart(CartService.loadLocal() || CartService.emptyCart);
    }
    catch {
      CartService.deleteLocal();
    }
    //повернення хуку - дія яка буде виконана при його завершені
    //для стратового хуку - це дія на завершення застосунку
    return () => {
      // alert("Exit and save" + JSON.stringify(cart))
      // CartService.saveLocal(cart);
    }
    //
  }, []);
  useEffect(() => {
    CartService.saveLocal(cart)
  }, [cart]);
  const cartService = new CartService(cart, setCart);

  return <AppContext.Provider value={{ showModal: setModal, cartService, activeCart: cart, setActiveCart: setCart, addToast, user, setUser, isBusy, setBusy }}>
    <Router toastQueue={toastQueue} setToastQueue={setToastQueue} />
    {modal && <Modal modal={modal} setModal={setModal} />}
  </AppContext.Provider>;
}

/*
toast - повідомлення, що з'являється на певний час, після чого зникає автоматично
Історично розміщувалось внизу екрану і з'являлось, виїжджаючи з-поза його меж, за що
отримало назву тост - як з тостеру
Задача: реалізувати систему повідомлень, передбачити різний час демонстрації
а також чергу відображення за умови одночасного надходження декількох повідомлень
стилізацію в різному представленні (інформація, помилка, тощо)

модальні повідомлення (на заміну alert, confirm) - такі, що 
блокують роботу із застосунком до реакції користувача (поки не натисне кнопку тощо)
*/
