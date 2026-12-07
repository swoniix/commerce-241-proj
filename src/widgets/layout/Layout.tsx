import { Link, Outlet } from "react-router-dom";
import { Search } from "lucide-react";
import './ui/Layout.css';
import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";
export default function Layout() {
  const { isBusy } = useContext(AppContext)
  return (
    <>
      <header className="site-header">
        <Link to="" className="logo">
          Shop
        </Link>
        <div className="search">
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
        </div>
        <nav>
          <Link to="/">Home</Link> {" "}
          <Link to="/about">About</Link> {" "}
          <Link to="/contact">Contact</Link>
          <Link to="/auth">Sign up</Link>
        </nav>
      </header >
      <nav className="header-bottom">
        <button type="button" className="all-btn">
          ☰ All
        </button>
        <Link to="/prime-video">Prime Video</Link>
        <Link to="/customer-service">Customer Service</Link>
        <Link to="/deals">Today's Deals</Link>
        <Link to="/registry">Registry</Link>
        <Link to="/gift-cards">Gift Cards</Link>
        <Link to="/sell">Sell</Link>
      </nav>
      <main>
        <Outlet />
      </main>
      <footer>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contacts</Link>
        </nav>
        <div>&copy; ITSTEP 2026</div>
      </footer>
      {isBusy && <div className="busy-wrapper">
        <div className="busy-content">
          <img src="loading.gif" />
        </div>
      </div>}
    </>
  )
}