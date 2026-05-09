"use client";

import dashboardStyles from "@/features/dashboard/Dashboard.module.css";
import styles from "./LegalPage.module.css";

const sections = [
  {
    title: "1. Aceitação dos termos",
    text: "Ao acessar ou utilizar o Zynk, você concorda com estas regras de uso e com as políticas aplicáveis à plataforma. Caso não concorde, recomendamos não utilizar o sistema.",
  },
  {
    title: "2. Uso da plataforma",
    text: "O Zynk oferece desafios interativos, quizzes, batalhas e competições digitais baseadas em desempenho, estratégia e conhecimento. O usuário deve utilizar a plataforma de forma lícita, respeitosa e compatível com as regras de cada experiência.",
  },
  {
    title: "3. Conta e segurança",
    text: "O usuário é responsável por manter suas informações de acesso protegidas e por todas as atividades realizadas em sua conta. Qualquer uso indevido deve ser comunicado aos canais oficiais do Zynk.",
  },
  {
    title: "4. Verificação cadastral",
    text: "Para usar saldo, depósitos, saques ou desafios pagos, o Zynk pode exigir validação de identidade, confirmação de titularidade e atualização cadastral quando necessário.",
  },
  {
    title: "5. Depósitos, saldo e saques",
    text: "O saldo pode ser usado para participar de experiências dentro da plataforma. Depósitos e saques devem ser feitos por meios autorizados e vinculados ao titular da conta. Operações podem ficar em análise quando houver inconsistência, suspeita de fraude ou uso indevido.",
  },
  {
    title: "6. Rankings e resultados",
    text: "Rankings e resultados seguem criterios informados em cada partida. Resultados podem ser revisados quando houver suspeita de fraude, abuso, falha tecnica ou violacao das regras.",
  },
  {
    title: "7. Condutas proibidas",
    text: "Não é permitido manipular resultados, automatizar participações, explorar falhas, criar contas falsas, violar direitos de terceiros ou prejudicar a experiência de outros usuários.",
  },
  {
    title: "8. Alterações",
    text: "A Alcore pode atualizar estes termos para refletir melhorias do Zynk, novas funcionalidades ou exigências legais. A versão vigente será sempre disponibilizada nesta página.",
  },
];

export default function TermsOfUse() {
  const pageContent = (
    <>
      <main className={styles.content}>
        <p className={styles.eyebrow}>Legal</p>
        <h1>Termos de uso</h1>
        <p className={styles.lead}>
          Estes termos definem as regras gerais para acesso e uso do Zynk, uma
          plataforma da Alcore para competição digital, desafios interativos e
          experiências com recompensa baseada em desempenho.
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
