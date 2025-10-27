import { LuSearch, LuUser, LuHeart, LuShoppingBag } from "react-icons/lu";

import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      {/* FIRST SECTION */}
      <div className="top-section">
        <h1 className="logo">MOODY STUDIO</h1>
        <ul className="nav-icons">
          <li>
            <LuSearch />
          </li>
          <li>
            <LuUser />
          </li>
          <li>
            <LuShoppingBag />
          </li>
          <li>
            <LuHeart />
          </li>
        </ul>
      </div>

      <hr />
      {/* SECOND SECTION */}

      <nav className="nav-links">
        <a href="#home">HOME</a>
        <a href="#shop">STORE</a>
        <a href="#accessories">ACCESSORIES</a>
        <a href="#brand">BRAND</a>
        <a href="#pages">PAGES</a>
        <a href="#about">ABOUT US</a>
        <a href="#news">NEWS</a>
        <a href="#contact">CONTACT US</a>
      </nav>

      <hr />
    </header>
  );
}
