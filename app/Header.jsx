"use client";
import { useState } from "react";
import Link from "next/link";
import "./css/Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (

    <header className="navbar">
      <div className="logo">Event Management</div>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link href="/DashBoard">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/ViewEvents">View Events</Link>
        <Link href="/AddEvent">Add Event</Link>
      </nav>

      {/* Mobile menu toggle (hamburger) */}
      <div className="menu-toggle" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
};

export default Header;