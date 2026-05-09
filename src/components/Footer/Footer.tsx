"use client";

import { Link } from "@/lib/navigation";
import Logo from "@/components/Logo";
import styles from "./Footer.module.css";

export default function Footer({ companyName = "Alcore", productName = "Zynk", isInternal = false }) {
  const year = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} ${isInternal ? styles.internalFooter : ""}`}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Logo />
          <p>
            Plataforma de competição e recompensa baseada em desempenho, criada
            para transformar conhecimento, estratégia e performance em desafios
            interativos.
          </p>
        </div>

        <div className={styles.links}>
          <div>
            <h2>Produto</h2>
            <Link href="/#sobre">Sobre</Link>
            <Link href="/x1">X1</Link>
            <Link href="/ranking">Ranking</Link>
          </div>

          <div>
            <h2>Empresa</h2>
            <span>Empresa mãe: {companyName}</span>
            <span>{productName} by {companyName}</span>
          </div>

          <div>
            <h2>Legal</h2>
            <Link href="/termos-de-uso">Termos de uso</Link>
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>
            © {year} {companyName}. Todos os direitos reservados.
          </span>
          <span>{productName} opera sob as diretrizes da {companyName}.</span>
        </div>
      </div>
    </footer>
  );
}
