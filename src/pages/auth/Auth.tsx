import { useState } from "react"

export default function Auth() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  return <>
    <h1>Sign in/up</h1>
    <input type="text" value={login} onChange={e => setLogin(e.target.value)} />
    <input type="password" value={password} onChange={e => setPassword(e.target.value)} />

  </>
}