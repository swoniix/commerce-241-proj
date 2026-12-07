import type IUser from "../model/IUser";

export default class UserApi {
  static authenticate(login: string, password: string): Promise<IUser | undefined> {
    return new Promise((resolve, reject) => {
      /*За вимогами безпеки процедура автентифікації повинна бути достатньо тривалою щоб ускладнити 
      задачу перебіру (brute force) Традиційноб тривалість автентифікаторів близтко 1 секунди */
      setTimeout(() => {
        if (login.length == 0 || password.length == 0) {
          reject("invalid credentials")
        }
        else if (login == 'user' && password == '123') {
          const now = new Date();
          resolve({
            id: 'user-1',
            name: "Mock User",
            email: "mock@gmail.com",
            phone: "+38067676767",
            imageUrl: "user.jpg",
            gender: "w",
            token: {
              jti: "mock-token-1",
              iat: new Date().toString(),
              exp: (now.getTime() + 1000 * 60 * 10).toString()
            }
          })
        }
        else {
          resolve(undefined)
        }
      }, 1100)
    });
  }
}