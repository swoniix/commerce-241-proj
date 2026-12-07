import { useContext, useEffect, useState } from "react"
import "./ui/Auth.css";
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";

export default function Auth() {
  // вилучаємо дані з контексту
  const { user, setUser, setBusy } = useContext(AppContext)
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate("/profile");
    }
  }, [user])
  //form 
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = login.length > 2 && password.length > 2

  const onAuthclick = () => {
    setBusy(true)
    UserApi.authenticate(login, password)
      .then((u) => {
        if (u) {
          setUser(u);
        }
        else {
          alert("Invalid");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Error in transfer data");
      })
      .finally(() => setBusy(false))
  }
  return <div className="auth-page-container">
    <h1>Sign in/up</h1>
    <input type="text" className="auth-input" placeholder="Sign up"
      value={login} onChange={e => setLogin(e.target.value)} />
    <input type="password" className="auth-input" placeholder="*********"
      value={password} onChange={e => setPassword(e.target.value)} />
    {/* <button onClick={isFormValid ? onAuthclick : undefined} className={"form-button " +
      (isFormValid ? "form-button-active" : "form-button-nonactive")}>Sign up</button> */
    }
    <SiteButton buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
      title="Entering"
      action={isFormValid ? onAuthclick : undefined} />
  </div>
}