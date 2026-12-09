export default class Base64 {
  static #textEncoder = new TextEncoder();
  static #textDecoder = new TextDecoder();
  static JSON: any;

  // https://datatracker.ietf.org/doc/html/rfc4648#section-4
  static encode(str: string): string {
    return btoa(String.fromCharCode(...Base64.#textEncoder.encode(str)));
  }
  static decode(str: string): string {
    return Base64.#textDecoder.decode(Uint8Array.from(atob(str), c => c.charCodeAt(0)));
  }
  // https://datatracker.ietf.org/doc/html/rfc4648#section-5
  static encodeUrl(str: string): string {
    return this.encode(str).replace(/\+/g, '-').replace(/\//g, '_'); //.replace(/=+$/, '');
  }
  static decodeUrl(str: string): string {
    return this.decode(str.replace(/\-/g, '+').replace(/\_/g, '/'));
  }
}
//кодування (транспортне кодування) -  перетворення даних довільного місту для підготовки
//їх передачі через протоколи, які містять зарезервовані символи
// деякі кодування називають через їх набір символів 
// base-16 - також відомий як HEX (гексадецимальне подання) 4 бит
// base-32                                                  5 бит 
// base-64 - існує декілька варінатів (посилання).          6 бит
// base-128 - ASCII (базовий)                               
// + заміна пробілу
// byte - 64 bit

//10101101 00110010 10100101 - 3 октети
//101011  010011  001010   100101 - 4 по 6 бит

// r        T       K      l
// rTKl - код почтакових 24 бит (3 октета)

// символи вирівнювання - у випадках коли біти октетів не є кратними до 6 
// = - "стерти останы 2 цифри (бити)"
// == - "стерти станні 4 цифри (біти)"