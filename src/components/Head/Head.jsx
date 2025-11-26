import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav>
      <ul style={{ display: "flex", justifyContent:"space-around", gap: "20px", listStyle: "none" , backgroundColor:" #5876b0ff", fontSize: "30px"}}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Header;
