import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";
import React from "react";
export default function Layout(
  { toastQueue, setToastQueue }:
    { toastQueue: IToast[], setToastQueue: React.Dispatch<React.SetStateAction<IToast[]>> }) {

  const { isBusy, user, activeCart: contextCart } = useContext(AppContext);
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
      <header className="site-header">
        <Link to="" className="logo">
          Luma
        </Link>
        {/* <div className="search">
          <select className="search-select" defaultValue="all" aria-label="Search in">
            <option value="all">All</option>
            <option value="arts">Arts &amp; Crafts</option>
            <option value="automotive">Automotive</option>
            <option value="baby">Baby</option>
            <option value="beauty">Beauty &amp; Personal Care</option>
            <option value="books">Books</option>
            <option value="boys">Boys&apos; Fashion</option>
            <option value="computers">Computers</option>
            <option value="deals">Deals</option>
            <option value="digital-music">Digital Music</option>
            <option value="electronics">Electronics</option>
            <option value="girls">Girls&apos; Fashion</option>
            <option value="health">Health &amp; Household</option>
            <option value="home">Home &amp; Kitchen</option>
            <option value="industrial">Industrial &amp; Scientific</option>
            <option value="kindle">Kindle Store</option>
            <option value="luggage">Luggage</option>
            <option value="mens">Men&apos;s Fashion</option>
            <option value="movies">Movies &amp; TV</option>
            <option value="music">Music, CDs &amp; Vinyl</option>
            <option value="pet">Pet Supplies</option>
            <option value="prime-video">Prime Video</option>
            <option value="software">Software</option>
            <option value="sports">Sports &amp; Outdoors</option>
            <option value="tools">Tools &amp; Home Improvement</option>
            <option value="toys">Toys &amp; Games</option>
            <option value="video-games">Video Games</option>
            <option value="womens">Women&apos;s Fashion</option>
          </select>
          <input type="text" placeholder="Searching..." />
          <button type="submit" className="search-btn" aria-label="Search">
            <Search size={20} strokeWidth={2.5} />
          </button>
        </div> */}
        <nav className="nav-center">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/fq">F&amp;Q</Link>
        </nav>
        <div className="nav-actions">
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
      {/* <nav className="header-bottom">
        <button type="button" className="all-btn">
          ☰ All
        </button>
        <Link to="/prime-video">Prime Video</Link>
        <Link to="/customer-service">Customer Service</Link>
        <Link to="/deals">Today's Deals</Link>
        <Link to="/registry">Registry</Link>
        <Link to="/gift-cards">Gift Cards</Link>
        <Link to="/sell">Sell</Link>
      </nav> */}
      < main >
        <Outlet />
      </main >
      <footer>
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
      {
        shownToast && <div className={`toast-message${shownToast.isUrgent ? " toast-message-error" : ""}`}
          role={shownToast.isUrgent ? "alert" : "status"}
          aria-live={shownToast.isUrgent ? "assertive" : "polite"}
        >
          {shownToast.message}
        </div>
      }
    </>
  )
}

