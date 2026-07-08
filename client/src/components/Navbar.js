import React from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");
    navigate("/login");

  };

  return (

    <nav className="navbar">

      <div className="logo">

         BookExchange

      </div>

      <div className="nav-links">

        <Link to="/home">

          Home

        </Link>

        <Link to="/search">

          Discover

        </Link>

        <Link to="/upload">

          Upload

        </Link>

        <Link to="/wishlist">

          Wishlist

        </Link>

        <Link to="/profile">

          My Library

        </Link>

      </div>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >

        Logout

      </button>

    </nav>

  );

}

export default Navbar;