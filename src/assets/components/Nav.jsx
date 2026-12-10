import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import LibraryLogo from "../Library.svg";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Nav = ({ numberOfItems }) => {
  function openMenu() {
    document.body.classList.add("menu--open");
    setMenuOpen(true);
  }

  function closeMenu() {
    document.body.classList.remove("menu--open");
    setMenuOpen(false);
  }

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={menuOpen ? "menu--open" : undefined}>
      <div className="nav__container">
        <Link to="/">
          <img src={LibraryLogo} alt="" className="logo" />
        </Link>
        <ul className="nav__links">
          <li className="nav__list">
            <Link to="/" className="nav__link">
              Home
            </Link>
          </li>
          <li className="nav__list">
            <Link to="/books" className="nav__link">
              Books
            </Link>
          </li>
          <button
            className="btn__menu"
            onClick={openMenu}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
          <li className="nav__icon">
            <Link to="/cart" className="nav__link">
              <FontAwesomeIcon icon="shopping-cart" />
            </Link>
            {numberOfItems > 0 && (
              <span className="cart__length">{numberOfItems}</span>
            )}
          </li>
        </ul>
      </div>
      <div className="menu__backdrop">
        <button
          className="btn__menu btn__menu--close"
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
        >
        </button>
        <ul className="menu__links">
          <li className="menu__list">
            <Link to="/" className="menu__link" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="menu__list">
            <Link to="/books" className="menu__link" onClick={closeMenu}>
              Books
            </Link>
          </li>
          <li className="menu__list">
            <Link to="/cart" className="menu__link" onClick={closeMenu}>
              Cart
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
