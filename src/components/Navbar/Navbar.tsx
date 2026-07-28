"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "beranda", path: "/" },
    { name: "profil", path: "/profil" },
    { name: "program", path: "/program" },
    { name: "galeri", path: "/galeri" },
    { name: "blog", path: "/blog" }
  ];

  return (
    <header className={styles.header}>
      <div className={`${styles.navContainer} container`}>
        {/* Requirement 3: 2 Logos (KKN & UBP University) in top header */}
        <Link href="/" className={styles.logoBadge} onClick={closeMenu}>
          <div className={styles.logosWrapper}>
            <Image
              src="/images/logo-kkn1.png"
              alt="Logo KKN Walahar"
              width={34}
              height={34}
              className={styles.logoImg}
              priority
            />
            <Image
              src="/images/logo_ubp.png"
              alt="Logo Universitas Buana Perjuangan Karawang"
              width={34}
              height={34}
              className={styles.logoImg}
              priority
            />
          </div>
          <div className={styles.brandTextWrapper}>
            <span className={styles.brandTitle}>KKN Walahar</span>
            <span className={styles.brandSubtitle}>UBP KARAWANG</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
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
        </nav>

        {/* Right Header: Social Links (Matching Screenshot) & Theme Toggle */}
        <div className={styles.headerRight}>
          <div className={styles.socialLinks}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="GitHub"
            >
              <FaGithub className={styles.socialIcon} />
              <span className={styles.socialLabel}>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="LinkedIn"
            >
              <FaLinkedin className={styles.socialIcon} />
              <span className={styles.socialLabel}>LinkedIn</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Instagram"
            >
              <FaInstagram className={styles.socialIcon} />
              <span className={styles.socialLabel}>Instagram</span>
            </a>
          </div>

          <ThemeToggle />

          {/* Mobile Hamburger Toggle */}
          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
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
