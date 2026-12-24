import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";
import React from "react";
import { CircleAlert, Info } from "lucide-react";
import themeLight from "../../app/ui/IThemeLight";
import themeDark from "../../app/ui/ThemeDark";
import typographyNunito, { typographyPlayfair } from "../../app/ui/Typography";

export default function Layout(
  { toastQueue, setToastQueue }:
    { toastQueue: IToast[], setToastQueue: React.Dispatch<React.SetStateAction<IToast[]>> }) {

  const { isBusy, user, activeCart: contextCart, theme, setTheme } = useContext(AppContext);
  const isDarkTheme = theme?.colorScheme.surface === themeDark.colorScheme.surface;
  const isPlayfair = theme?.typography.bodyMedium.fontFamily?.includes("Playfair") ?? false;
  const cart = contextCart ?? { items: [], price: 0 };
  const cartCount = cart.items.reduce((total, item) => total + item.quantity, 0);
  const [shownToast, setShownToast] = useState<IToast | undefined>();

  useEffect(() => {
    // console.log(toastQueue, shownToast);
    if (toastQueue.length > 0) {
      if (!shownToast) {
        let toast = toastQueue[0]
        setShownToast(toast);
        setTimeout(
          () => {
            setToastQueue((prev) => prev.filter((t => t.id != toast.id))),
              setShownToast(undefined);
          },
          (toastQueue[0].interval ?? 3) * 1000
        );
      }
    }
  }, [toastQueue])

  return (
    <>
      <div className="sale-container"> ORDER ONLINE TODAY </div>
      <header className="site-header" style={theme?.typography.bodyMedium}>
        <Link to="" className="logo">
          Luma
        </Link>

        <nav className="nav-center">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/fq">F&amp;Q</Link>
        </nav>

        <div className="nav-actions">
          <div className="site-settings" aria-label="Display settings">
            <button
              type="button"
              className="site-settings-button material-symbols-outlined"
              title={isDarkTheme ? "Switch to light theme" : "Switch to dark theme"}
              aria-label={isDarkTheme ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setTheme({ ...(isDarkTheme ? themeLight : themeDark), typography: theme?.typography ?? typographyNunito })}
            >
              {isDarkTheme ? "light_mode" : "dark_mode"}
            </button>
            <button
              type="button"
              className={`site-settings-button material-symbols-outlined${isPlayfair ? " site-settings-button--active" : ""}`}
              title={isPlayfair ? "Switch to Nunito font" : "Switch to Playfair font"}
              aria-label={isPlayfair ? "Switch to Nunito font" : "Switch to Playfair font"}
              aria-pressed={isPlayfair}
              onClick={() => theme && setTheme({ ...theme, typography: isPlayfair ? typographyNunito : typographyPlayfair })}
            >
              custom_typography
            </button>
          </div>

          <Link to="/" ><span className="material-symbols-outlined">search</span></Link> {" "}
          <Link to="/" >
            <span className="material-symbols-outlined">
              favorite
            </span></Link> {" "}
          <Link to="/cart" aria-label="Shopping cart">
            <span className="nav-cart-link"
              title={cart.items.length === 0
                ? "Cart is empty"
                : `In basket: ${cartCount} items, total ${cart.price} UAH`}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              <span className="cart-count">{cartCount}</span>
            </span>
          </Link>
          {user ?
            <Link className="header-nav-link" to="/profile">
              <img src={user.imageUrl} alt='User' className="nav-user-avatar" />
            </Link>
            : <Link className="header-nav-link" to="/auth">
              <span className="material-symbols-outlined">account_circle</span></Link>}
        </div>

      </header >
      <main style={{ backgroundColor: theme?.colorScheme.surface, color: theme?.colorScheme.onSurface, ...theme?.typography.bodyMedium }}>
        <Outlet />
      </main >
      <footer style={theme?.typography.bodySmall}>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/fq">F&amp;Q</Link>
        </nav>
        <div className="footer-bottom">
          Розробка комерційних додатків, &copy; ITSTEP, KN-P-241, 2026
        </div>
      </footer>
      {
        isBusy && <div className="busy-wrapper">
          <div className="busy-content">
            <img src="loading.gif" />
          </div>
        </div>
      }
      {shownToast && (
        <div
          className={`toast-message${shownToast.isUrgent ? " toast-message-error" : ""}`}
          role={shownToast.isUrgent ? "alert" : "status"}
          aria-live={shownToast.isUrgent ? "assertive" : "polite"}
        >
          <div className="toast-heading">
            <span aria-hidden="true">
              {shownToast.isUrgent ? (
                <CircleAlert size={18} aria-hidden="true" />
              ) : (
                <Info size={18} aria-hidden="true" />
              )}
            </span>
            <strong>
              {shownToast.title ?? (shownToast.isUrgent ? "Ошибка" : "Информация")}
            </strong>
          </div>

          <div>{shownToast.message}</div>
        </div>
      )}
    </>
  )
}

