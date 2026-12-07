/*
Контекст(оточення) -  утворення Реакт-вузла, який дозволяє впровадити 
дані при свому створенні та вилучити ці дані у довільному дочірному вузлі
Оскільки ТС типізований, дані що відносяться до контексту також мають бути
типізовані. Для цього описується інтерфейс
*/

import type IUser from "../../entities/user/model/IUser";

export default interface IAppContext {
  user?: IUser,
  setUser(_: IUser | undefined): void,
  isBusy: boolean,
  setBusy(_: boolean): void,

}