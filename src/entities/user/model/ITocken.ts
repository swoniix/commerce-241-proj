export default interface IToken {
  jti: string, //jwt id
  iat: string, //видача
  exp: string,// expire date
}
/*
Токен(посвідчення, жетон) - "перепустка", що використовується для авторізації
В деяких задачаї токени поділяють на за призначенням:
- токени автентфікації
- токени оновлення(refresh)
*/