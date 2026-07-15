"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Profil Tim", path: "/profil" },
    { name: "Program Kerja", path: "/program" },
    { name: "Galeri", path: "/galeri" },
    { name: "Blog", path: "/blog" }
  ];

  return (
    <header className={styles.header}>
      <div className={`${styles.navContainer} container`}>
        <Link href="/" className={styles.logoLink} onClick={closeMenu}>
          <div className={styles.navbarLogos}>
            <Image
              src="/images/logo-kkn1.png"
              alt="Logo KKN Walahar"
              width={40}
              height={40}
              className={styles.logoImg}
              priority
            />
            <Image
              src="/images/logo_ubp.png"
              alt="Logo UBP Karawang"
              width={40}
              height={40}
              className={styles.logoImg}
              priority
            />
          </div>
          <span className={styles.logoText}>KKN Walahar</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
              >
                {link.name}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        {/* Mobile Actions (ThemeToggle & Hamburger) */}
        <div className={styles.mobileActions}>
          <ThemeToggle />
          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <nav className={`${styles.mobileNav} ${isOpen ? styles.mobileNavOpen : ""}`}>
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`${styles.mobileNavLink} ${isActive ? styles.mobileActiveLink : ""}`}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
