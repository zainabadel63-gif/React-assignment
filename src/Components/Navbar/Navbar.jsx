import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import tap from "../../assets/download.svg";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <>
      <div className={styles.navbarContainer}>
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <Link to="">
              <h1>START FRAMEWORK</h1>
            </Link>
          </div>
          <ul className={styles.desktopMenu}>
            <li>
              <NavLink to="about" className={({ isActive }) => 
                isActive ? styles.activeLink : styles.navLink
              }>
                ABOUT
              </NavLink>
            </li>
            <li>
              <NavLink to="portfolio" className={({ isActive }) => 
                isActive ? styles.activeLink : styles.navLink
              }>
                PORTFOLIO
              </NavLink>
            </li>
            <li>
              <NavLink to="contact" className={({ isActive }) => 
                isActive ? styles.activeLink : styles.navLink
              }>
                CONTACT
              </NavLink>
            </li>
          </ul>

          <img
            onClick={toggleMenu}
            src={tap}
            className={styles.menuIcon}
            alt="Menu toggle"
          />
        </div>
        <ul className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : styles.mobileMenuClosed}`}>
          <li>
            <NavLink to="about" className={({ isActive }) => 
              isActive ? styles.activeLink : styles.navLink
            } onClick={() => setIsMenuOpen(false)}>
              ABOUT
            </NavLink>
          </li>
          <li>
            <NavLink to="portfolio" className={({ isActive }) => 
              isActive ? styles.activeLink : styles.navLink
            } onClick={() => setIsMenuOpen(false)}>
              PORTFOLIO
            </NavLink>
          </li>
          <li>
            <NavLink to="contact" className={({ isActive }) => 
              isActive ? styles.activeLink : styles.navLink
            } onClick={() => setIsMenuOpen(false)}>
              CONTACT
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}