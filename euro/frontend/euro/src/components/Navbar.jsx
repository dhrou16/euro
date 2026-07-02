import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/euro.png";
import cartIcon from "../assets/icons8-cart.gif";
import accountIcon from "../assets/icons8-account-48.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="EURO" className="brand__logo" />
        </Link>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={open ? "bar bar--1" : "bar"}></span>
          <span className={open ? "bar bar--2" : "bar"}></span>
          <span className={open ? "bar bar--3" : "bar"}></span>
        </button>

        <nav className={open ? "nav nav--open" : "nav"}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/shop" onClick={() => setOpen(false)}>Shop</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>
        </nav>

        <div className="nav__icons">
          <Link to="/login"><img src={accountIcon} alt="Account" className="nav__icon" /></Link>
          <Link to="/shop"><img src={cartIcon} alt="Cart" className="nav__icon" /></Link>
        </div>
      </div>
    </header>
  );
}