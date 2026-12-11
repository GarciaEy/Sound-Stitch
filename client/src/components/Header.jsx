import { Link, NavLink } from "react-router-dom";
import { useBag } from "../bag/BagContext";
import { useAuth } from "../auth/AuthContext";

export default function Header() {
  const { count } = useBag();
  const { user } = useAuth();

  return (
    <header className="site-header">
      <div className="window-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <Link to="/" className="site-logo">
        <img src="/images/logo-icon.svg" alt="Sound Stitch home" />
      </Link>

      <nav className="site-nav" aria-label="Main">
        <NavLink to="/" end className="pill pill-white">
          Home
        </NavLink>
        <NavLink to="/shop" className="pill">
          Shop
        </NavLink>
        <NavLink to="/club" className="pill pill-blue">
          Meet the Club
        </NavLink>
        <NavLink to="/our-story" className="pill pill-green">
          Our Story
        </NavLink>
      </nav>

      <div className="header-icons">
        <Link
          to="/bag"
          className="icon-button"
          aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 8h12l-1 12H7L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          {count > 0 && <span className="bag-count">{count}</span>}
        </Link>

        <Link
          to="/locker"
          className="icon-button"
          aria-label={user ? "My locker" : "Sign in to my locker"}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
