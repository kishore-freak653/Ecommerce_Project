import React from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Products", path: "/" },
  { label: "Cart", path: "/cart" },
  { label: "Checkout", path: "/checkout" },
];

const Navbar = () => {
  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#000",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
      }}
    >
      {/* INNER CONTAINER */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 24px",
        }}
      >
        {/* Logo */}
        <h1
          style={{
            color: "#fff",
            margin: 0,
            fontSize: "22px",
            letterSpacing: "1px",
          }}
        >
          Shopify
        </h1>

        {/* Menu */}
        <div
          style={{
            display: "flex",
            gap: "28px",
          }}
        >
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                textDecoration: "none",
                color: isActive ? "#00e5ff" : "#fff",
                fontWeight: "500",
                fontSize: "15px",
                padding: "6px 0",
                borderBottom: isActive
                  ? "2px solid #00e5ff"
                  : "2px solid transparent",
                transition: "all 0.2s ease",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
