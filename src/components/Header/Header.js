import React from "react";
import classNames from "classnames/bind";
import styles from "./Header.module.css";
import { NavLink } from "react-router-dom";

const cx = classNames.bind(styles);

function Header() {
  return (
    <header className={cx("wrapper")}>
      <div className={cx("logo")}>MyLogo</div>
      <nav className={cx("nav")}>
        <NavLink to="/" className={cx("link", "active")}>Home</NavLink>
        <NavLink to="/about" className={cx("link")}>About</NavLink>
        <NavLink to="/contact" className={cx("link")}>Contact</NavLink>
      </nav>
    </header>
  );
}

export default Header;
