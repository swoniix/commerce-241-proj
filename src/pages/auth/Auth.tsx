import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./ui/Auth.css";
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import UserService from "../../entities/user/lib/UserService";

export default function Auth() {
  const { user, setUser, setBusy, addToast } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/profile");
    }
  }, [user, navigate]);

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [isRemember, setRemember] = useState(false);

  // These become true after the user leaves each field.
  const [loginTouched, setLoginTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const validateLogin = (value: string): string => {
    if (!value) return "Login is required";

    // Only letters and numbers are allowed.
    if (!/^[\p{L}\p{N}]+$/u.test(value)) {
      return "Use only letters and numbers, without spaces";
    }

    return "";
  };

  const validatePassword = (value: string): string => {
    if (value.length < 8) return "Password must be at least 8 characters";
    if (!/\p{Ll}/u.test(value)) return "Add a lowercase letter";
    if (!/\p{Lu}/u.test(value)) return "Add an uppercase letter";
    if (!/\p{N}/u.test(value)) return "Add a number";
    if (!/[^\p{L}\p{N}\s]/u.test(value)) return "Add a special character";

    return "";
  };

  // Keep errors hidden until the user leaves the field.
  const loginError = loginTouched ? validateLogin(login) : "";
  const passwordError = passwordTouched ? validatePassword(password) : "";

  const isFormValid =
    !validateLogin(login) && !validatePassword(password);

  const onAuthClick = () => {
    setBusy(true);

    UserApi.authenticate(login, password)
      .then((authenticatedUser) => {
        if (authenticatedUser) {
          if (isRemember) {
            UserService.saveLocal(authenticatedUser);
          }

          setUser(authenticatedUser);
        } else {
          addToast({
            id: crypto.randomUUID(),
            message: "Invalid login or password",
            isUrgent: true,
          });
        }
      })
      .catch((error) => {
        console.error(error);
        addToast({
          id: crypto.randomUUID(),
          message: "Invalid login or password",
          isUrgent: true,
        });
      })
      .finally(() => setBusy(false));
  };

  return (
    <div className="auth-page-container">
      <h1>Sign in/up</h1>

      <input
        type="text"
        className="auth-input"
        placeholder="Login"
        value={login}
        onChange={(event) => setLogin(event.target.value)}
        onBlur={() => setLoginTouched(true)}
        aria-invalid={Boolean(loginError)}
      />
      {loginError && (
        <small className="auth-field-error">{loginError}</small>
      )}

      <input
        type="password"
        className="auth-input"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        onBlur={() => setPasswordTouched(true)}
        aria-invalid={Boolean(passwordError)}
      />
      {passwordError && (
        <small className="auth-field-error">{passwordError}</small>
      )}

      <div className="auth-input">
        <input
          type="checkbox"
          checked={isRemember}
          id="remember"
          onChange={(event) => setRemember(event.target.checked)}
        />
        <label htmlFor="remember">Remember me</label>
      </div>

      <SiteButton
        buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
        title="Sign in"
        action={isFormValid ? onAuthClick : undefined}
      />
    </div>
  );
}