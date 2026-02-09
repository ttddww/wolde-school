import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="logo">Wolde Driving School</div>

      <nav className="main-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/online">Online Classes</Link>
        <Link to="/registration">Student Registration</Link>
        <Link to="/payment">Payment</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
