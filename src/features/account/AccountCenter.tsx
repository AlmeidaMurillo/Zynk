"use client";

import { Link, NavLink } from "@/lib/navigation";
import styles from "./AccountCenter.module.css";

const accountNav = [
  { label: "Perfil", to: "/configuracoes", view: "profile" },
  { label: "Depósito", to: "/deposito", view: "deposit" },
  { label: "Saque", to: "/saque", view: "withdraw" },
  { label: "Histórico", to: "/historico", view: "history" },
];

const meta = {
  profile: {
    eyebrow: "Configurações",
    title: "Perfil e segurança",
    description:
      "Gerencie seus dados, verificação da conta, preferências e acessos da plataforma.",
  },
  deposit: {
    eyebrow: "Carteira",
    title: "Depósito de saldo",
    description:
      "Adicione saldo à sua conta para participar de desafios, quizzes e batalhas.",
  },
  withdraw: {
    eyebrow: "Carteira",
    title: "Saque de recompensas",
    description:
      "Solicite a retirada do valor disponível depois da conferência de segurança.",
  },
  history: {
    eyebrow: "Movimentações",
    title: "Histórico da conta",
    description:
      "Acompanhe depósitos, saques, entradas em desafios e recompensas recebidas.",
  },
};

const amountOptions = ["R$ 10", "R$ 25", "R$ 50", "R$ 100"];

const historyRows = [
  {
    date: "03/05/2026",
    type: "Depósito",
    description: "Saldo via Pix",
    amount: "+ R$ 50,00",
    status: "Concluído",
  },
  {
    date: "03/05/2026",
    type: "Desafio",
    description: "Quiz relâmpago",
    amount: "- R$ 5,00",
    status: "Finalizado",
  },
  {
    date: "02/05/2026",
    type: "Recompensa",
    description: "Top 10 batalha estratégica",
    amount: "+ R$ 32,00",
    status: "Liberado",
  },
  {
    date: "01/05/2026",
    type: "Saque",
    description: "Chave Pix cadastrada",
    amount: "- R$ 25,00",
    status: "Em análise",
  },
];

function viewClass({ isActive }) {
  return `${styles.tabLink} ${isActive ? styles.tabLinkActive : ""}`;
}

function Field({ label, children }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      {children}
    </label>
  );
}

function StatusItem({ title, text, tone = "neutral" }) {
  return (
    <article className={`${styles.statusItem} ${styles[tone]}`}>
      <span>{title}</span>
      <p>{text}</p>
    </article>
  );
}

function ProfileView() {
  return (
    <div className={styles.contentGrid}>
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <span>Dados pessoais</span>
            <h2>Informações do perfil</h2>
          </div>
          <button type="button">Salvar alterações</button>
        </div>

        <div className={styles.formGrid}>
          <Field label="Nome completo">
            <input defaultValue="Murillo Almeida" type="text" />
          </Field>
          <Field label="Nome de usuário">
            <input defaultValue="murillo" type="text" />
          </Field>
          <Field label="E-mail">
            <input defaultValue="murillo@email.com" type="email" />
          </Field>
          <Field label="Telefone">
            <input defaultValue="(11) 99999-0000" type="tel" />
          </Field>
          <Field label="CPF">
            <input defaultValue="***.***.***-**" type="text" />
          </Field>
          <Field label="Data de nascimento">
            <input defaultValue="1999-08-15" type="date" />
          </Field>
        </div>
      </section>

      <aside className={styles.sideStack}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <span>Verificação</span>
              <h2>Conta preparada</h2>
            </div>
          </div>
          <div className={styles.statusStack}>
            <StatusItem title="E-mail confirmado" text="Acesso principal validado." tone="strong" />
            <StatusItem title="Documento" text="Necessário para liberar saque." />
            <StatusItem title="Carteira" text="Depósitos ativos. Saques após validação." />
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <span>Preferências</span>
              <h2>Notificações</h2>
            </div>
          </div>
          <div className={styles.preferenceList}>
            <label>
              <span>Alertas de desafios ao vivo</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label>
              <span>Resumo de movimentações</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label>
              <span>Confirmação em dois passos</span>
              <input type="checkbox" />
            </label>
          </div>
        </section>
      </aside>
    </div>
  );
}

function DepositView() {
  return (
    <div className={styles.contentGrid}>
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <span>Novo depósito</span>
            <h2>Adicionar saldo</h2>
          </div>
          <strong>Saldo atual: R$ 0,00</strong>
        </div>

        <div className={styles.amountGrid}>
          {amountOptions.map((amount) => (
            <button type="button" key={amount}>
              {amount}
            </button>
          ))}
        </div>

        <div className={styles.formGrid}>
          <Field label="Valor personalizado">
            <input placeholder="R$ 0,00" type="text" />
          </Field>
          <Field label="Método">
            <select defaultValue="pix">
              <option value="pix">Pix</option>
              <option value="card">Cartão</option>
              <option value="bank">Transferência</option>
            </select>
          </Field>
          <Field label="CPF do pagador">
            <input placeholder="Digite o CPF" type="text" />
          </Field>
          <Field label="E-mail para recibo">
            <input defaultValue="murillo@email.com" type="email" />
          </Field>
        </div>

        <button className={styles.primaryAction} type="button">
          Gerar depósito
        </button>
      </section>

      <aside className={styles.sideStack}>
        <section className={styles.balancePanel}>
          <span>Resumo</span>
          <strong>R$ 0,00</strong>
          <p>Saldo disponível para desafios após confirmação do pagamento.</p>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <span>Como funciona</span>
              <h2>Fluxo do depósito</h2>
            </div>
          </div>
          <div className={styles.stepList}>
            <p>Escolha o valor e o método de pagamento.</p>
            <p>Confirme os dados antes de gerar a cobrança.</p>
            <p>O saldo entra na carteira depois da confirmação.</p>
          </div>
        </section>
      </aside>
    </div>
  );
}

function WithdrawView() {
  return (
    <div className={styles.contentGrid}>
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <span>Novo saque</span>
            <h2>Solicitar retirada</h2>
          </div>
          <strong>Disponível: R$ 0,00</strong>
        </div>

        <div className={styles.formGrid}>
          <Field label="Valor do saque">
            <input placeholder="R$ 0,00" type="text" />
          </Field>
          <Field label="Tipo de chave Pix">
            <select defaultValue="cpf">
              <option value="cpf">CPF</option>
              <option value="email">E-mail</option>
              <option value="phone">Telefone</option>
              <option value="random">Chave aleatória</option>
            </select>
          </Field>
          <Field label="Chave Pix">
            <input placeholder="Informe sua chave" type="text" />
          </Field>
          <Field label="Nome do titular">
            <input defaultValue="Murillo Almeida" type="text" />
          </Field>
        </div>

        <div className={styles.noticeBox}>
          <strong>Antes de sacar</strong>
          <p>
            Confirme que seus dados estão corretos. Saques podem passar por análise
            para proteger a conta e evitar movimentações indevidas.
          </p>
        </div>

        <button className={styles.primaryAction} type="button">
          Solicitar saque
        </button>
      </section>

      <aside className={styles.sideStack}>
        <section className={styles.balancePanel}>
          <span>Carteira</span>
          <strong>R$ 0,00</strong>
          <p>Saldo elegível para retirada depois das regras de liberação.</p>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <span>Segurança</span>
              <h2>Conferência</h2>
            </div>
          </div>
          <div className={styles.statusStack}>
            <StatusItem title="Perfil" text="Dados precisam estar completos." />
            <StatusItem title="Titularidade" text="Chave Pix deve pertencer ao usuário." />
            <StatusItem title="Prazo" text="Solicitação registrada para análise." />
          </div>
        </section>
      </aside>
    </div>
  );
}

function HistoryView() {
  return (
    <div className={styles.historyGrid}>
      <section className={styles.metricGrid}>
        <article>
          <span>Depósitos</span>
          <strong>R$ 50,00</strong>
        </article>
        <article>
          <span>Saques</span>
          <strong>R$ 25,00</strong>
        </article>
        <article>
          <span>Partidas</span>
          <strong>12</strong>
        </article>
        <article>
          <span>Ganhos</span>
          <strong>R$ 32,00</strong>
        </article>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <span>Registros</span>
            <h2>Últimas movimentações</h2>
          </div>
          <div className={styles.filterGroup}>
            <button type="button">Tudo</button>
            <button type="button">Carteira</button>
            <button type="button">Partidas</button>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {historyRows.map((row) => (
                <tr key={`${row.date}-${row.type}-${row.description}`}>
                  <td>{row.date}</td>
                  <td>{row.type}</td>
                  <td>{row.description}</td>
                  <td>{row.amount}</td>
                  <td>
                    <span className={styles.statusBadge}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function renderView(view) {
  if (view === "deposit") return <DepositView />;
  if (view === "withdraw") return <WithdrawView />;
  if (view === "history") return <HistoryView />;
  return <ProfileView />;
}

export default function AccountCenter({ view = "profile" }) {
  const page = meta[view] || meta.profile;

  return (
    <div className={styles.pageInner}>
        <header className={styles.hero}>
          <div>
            <span>{page.eyebrow}</span>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </div>
          <Link href="/">Voltar ao painel</Link>
        </header>

        <nav className={styles.tabs} aria-label="Seções da conta">
          {accountNav.map((item) => (
            <NavLink className={viewClass} href={item.to} key={item.view}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {renderView(view)}
    </div>
  );
}
