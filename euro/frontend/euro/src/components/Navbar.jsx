import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand">
          <img src="/euro.png" alt="Euro logo" className="navbar__logo" />
        </Link>

        <div className="navbar__actions">
          <Link to="/admin" className="navbar__action">
            <img
              src="/icons8-account-48.png"
              alt="Account"
              className="navbar__icon navbar__icon--account"
            />
            <span>Login</span>
          </Link>

          <Link to="/checkout" className="navbar__action">
            <img
              src="/icons8-cart.gif"
              alt="Cart"
              className="navbar__icon navbar__icon--cart"
            />
            <span>Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}