import React from "react";
import { Link } from "react-router-dom";

import "./Navbar.css";

//Navbar for top Tab

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="navbar-title" to="/register">
        Register
      </Link>{" "}
      |{""}
      <Link className="navbar-title" to="/login">
        Login
      </Link>{" "}
      |{" "}
      <Link className="navbar-title" to="/dashboard">
        Dashboard
      </Link>
    </nav>
  );
}

export default Navbar;
