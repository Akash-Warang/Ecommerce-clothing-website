import React, { useState } from "react";
import logo from "../assets/logo.png";
import cart from "../assets/cart_icon.png";
import "../Navbar/Navbar.css";
import { Link, Links } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("Shop");
  let { getTotalitem } = useContext(ShopContext);
  return (
    <>
      <div className="navbar">
        <Link to={"/"} style={{ textDecoration: "none" }}>
          <div className="navlogo" onClick={() => {
              setMenu("shop");
            }}>
            <img src={logo} alt="" />
            <p>Shopper's Cart</p>
          </div>{" "}
        </Link>
        <ul className="nav-list">
          <li
            onClick={() => {
              setMenu("shop");
            }}
          >
            <Link to={"/"} style={{ textDecoration: "none" }}>
              Shop
            </Link>{" "}
            {menu === "shop" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("mens");
            }}
          >
            <Link to={"mens"} style={{ textDecoration: "none" }}>
              Mens
            </Link>{" "}
            {menu === "mens" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("womens");
            }}
          >
            <Link to={"womens"} style={{ textDecoration: "none" }}>
              Womens
            </Link>{" "}
            {menu === "womens" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("kids");
            }}
          >
            <Link to={"kids"} style={{ textDecoration: "none" }}>
              Kids
            </Link>{" "}
            {menu === "kids" ? <hr /> : <></>}
          </li>
        </ul>

        <div className="nav-cart">
          <Link to={"/login"}>
            <button>Login</button>
          </Link>
          <Link to={"/cart"}>
            <img src={cart} alt="" />
          </Link>
          <div className="nav-cart-count">{getTotalitem()}</div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
