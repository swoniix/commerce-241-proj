import { useContext, useEffect, useState } from "react"
import "./ui/Auth.css";
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import UserService from "../../entities/user/lib/UserService";

export default function Auth() {
  // вилучаємо дані з контексту
  const { user, setUser, setBusy, addToast } = useContext(AppContext)
  
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate("/profile");
    }
  }, [user])
  //form 
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [isRemember, setRemember] = useState(false);

  const isFormValid = login.length > 2 && password.length > 2

  const onAuthclick = () => {
    setBusy(true)
    UserApi.authenticate(login, password)
      .then((u) => {
        if (u) {
          if (isRemember) {
            //зберігаємо одержані дані до локального сховища
            UserService.saveLocal(u);
          }
          setUser(u);
        }
        else {
          addToast({ message: "Invalid login or password", isUrgent: true });
        }
      })
      .catch((err) => {
        console.error(err);
        addToast({ message: "Error connecting to the server", isUrgent: true });
      })
      .finally(() => setBusy(false))
  }
  return <div className="auth-page-container">
    <h1>Sign in/up</h1>
    <input type="text" className="auth-input" placeholder="Sign up"
      value={login} onChange={e => setLogin(e.target.value)} />
    <input type="password" className="auth-input" placeholder="*********"
      value={password} onChange={e => setPassword(e.target.value)} />

    <div className="auth-input">
      <input type="checkbox" checked={isRemember} id="remember"
        onChange={e => setRemember(e.target.checked)} />
      <label htmlFor="remember">
        Remember me</label>
    </div>

    <SiteButton buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
      title="Sign in"
      action={isFormValid ? onAuthclick : undefined} />
  </div>
}
