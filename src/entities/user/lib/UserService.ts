
import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";
// Сервіси - набори методів для спрощення роботи 


export default class UserService {
  static restoreLocal(): IUser | undefined {
    const user = UserService.loadLocal();
    if (user === undefined) return undefined;

    const expirationTime = Number(user.token?.exp);
    if (!Number.isFinite(expirationTime) || expirationTime <= Date.now()) {
      UserService.deleteLocal();
      return undefined;
    }

    return user;
  }
  static #userKey: string = "user-241"

  static saveLocal(user: IUser): void {
    window.localStorage.setItem(
      UserService.#userKey,
      Base64.encode(JSON.stringify(user))
    )
  }
  static loadLocal(): IUser | undefined {
    let user = window.localStorage.getItem(
      UserService.#userKey
    )
    if (user == null) return undefined;
    return JSON.parse(Base64.decode(user))
  }
  static deleteLocal(): void {
    window.localStorage.removeItem(
      UserService.#userKey
    )
  }

}
