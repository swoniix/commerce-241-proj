import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>()
  const [isBusy, setBusy] = useState<boolean>(false)
  //на старті при запуску застосунку перевіряємо наявність 
  //збережених локальних даних та відновлюємо їх
  useEffect(() => {
    try {
      setUser(UserService.loadLocal())
    }
    catch {
      UserService.deleteLocal();
    }
  }, []) // стартовий хук

  return <AppContext.Provider value={{ user, setUser, isBusy, setBusy }}>
    <Router />

  </AppContext.Provider>
}
/* 
Toast - повідомлення що зʼявляється на певний чай після чого зникає автоматично. 
Історічно розміщувалось в низу екрана і зʼявлялось "виїжджаючи" з-поза його меж,
за що отримало назву (тост - як з тостера)
Задача реалізувати систему повідомлень, передбачити різний час демонтрації,
а також чергу відображення за умовою одночасного надходження декількох повідомлень
стилізацію в різному представленні (інформація, помилка тощо)

Модальні повідомлення - (на заміну alert,...) - такі що блокують роботу 
з застосунком до реакції користувача
*/