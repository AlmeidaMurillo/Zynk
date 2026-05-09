"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/lib/navigation";
import styles from "./Logo.module.css";

const logoImage = "/images/LOGO.png";

function LogoImage({ href, onClick }) {
  return (
    <Link
      className={styles.logoImageLink}
      href={href}
      onClick={onClick}
      aria-label="Zynk, pagina inicial"
    >
      <span className={styles.logoMark} aria-hidden="true">
        <img src={logoImage} alt="" className={styles.logoImage} />
      </span>
      <span className={styles.srOnly}>Zynk</span>
    </Link>
  );
}

function LogoName({ href, onClick }) {
  return (
    <Link
      className={styles.logoText}
      href={href}
      onClick={onClick}
      aria-label="Zynk, pagina inicial"
    >
      <span className={styles.logoName}>Zynk</span>
    </Link>
  );
}

export default function Logo({ className = "", href = "/", showName = true }) {
  const pathname = usePathname();

  function handleClick() {
    if (href === "/" && pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }

  return (
    <span className={`${styles.logo} ${className}`}>
      <LogoImage href={href} onClick={handleClick} />
      {showName && <LogoName href={href} onClick={handleClick} />}
    </span>
  );
}
