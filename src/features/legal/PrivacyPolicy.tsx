"use client";

import dashboardStyles from "@/features/dashboard/Dashboard.module.css";
import styles from "./LegalPage.module.css";

const sections = [
  {
    title: "1. Informações coletadas",
    text: "Podemos coletar dados de cadastro, contato, autenticação, endereço, documento, data de nascimento, preferências, histórico de desafios, pontuações, rankings e informações técnicas necessárias para operar o Zynk.",
  },
  {
    title: "2. Uso dos dados",
    text: "Utilizamos dados para criar e proteger contas, validar identidade, entregar desafios, registrar desempenho, calcular rankings, analisar operações financeiras, prevenir fraudes e cumprir obrigações legais.",
  },
  {
    title: "3. Dados financeiros e verificação",
    text: "Quando houver depósitos, saques, saldo interno ou recompensas, podemos tratar registros de transações, titularidade de meios de pagamento e informações necessárias para verificação cadastral e segurança operacional.",
  },
  {
    title: "4. Compartilhamento",
    text: "A Alcore não vende dados pessoais. Informações podem ser compartilhadas com fornecedores essenciais, autoridades competentes ou parceiros operacionais quando necessário para funcionamento, segurança ou cumprimento legal.",
  },
  {
    title: "5. Cookies e tecnologias",
    text: "Podemos usar cookies e tecnologias semelhantes para manter sessões, lembrar preferências, medir desempenho da plataforma e melhorar a experiência do usuário.",
  },
  {
    title: "6. Segurança",
    text: "Aplicamos medidas técnicas e organizacionais para proteger dados contra acesso indevido, perda, uso irregular ou alteração não autorizada.",
  },
  {
    title: "7. Direitos do usuário",
    text: "O usuário pode solicitar acesso, correção, atualização ou exclusão de dados pessoais, conforme a legislação aplicável e as necessidades operacionais da plataforma.",
  },
];

export default function PrivacyPolicy() {
  const pageContent = (
    <>
      <main className={styles.content}>
        <p className={styles.eyebrow}>Legal</p>
        <h1>Política de privacidade</h1>
        <p className={styles.lead}>
          Esta política explica como a Alcore trata dados relacionados ao Zynk,
          incluindo informações utilizadas para cadastro, segurança, competições,
          rankings, experiências com recompensa e melhoria da experiência.
        </p>
        <span className={styles.updated}>Atualizado em 03 de maio de 2026</span>

        <div className={styles.sectionList}>
          {sections.map((section) => (
            <section className={styles.section} key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </main>
    </>
  );

  return (
    <div className={dashboardStyles.mainInner}>
      {pageContent}
    </div>
  );
}
