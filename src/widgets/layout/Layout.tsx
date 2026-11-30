import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
export default function Layout() {
  return (
    <>
      <header>
        <div className="logo">
          Commerce-241
        </div>
        <div className="search">
          <input type="text" placeholder="Searching..." />
        </div>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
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
    </>
  )
}