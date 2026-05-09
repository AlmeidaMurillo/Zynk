"use client";

import { Link } from "@/lib/navigation";
import type { CSSProperties } from "react";
import styles from "./Dashboard.module.css";

const heroMetrics = [
  { value: "248", label: "salas abertas" },
  { value: "1.284", label: "jogadores online" },
  { value: "7", label: "modos planejados" },
];

const featureCards = [
  {
    icon: "users",
    tone: "green",
    title: "Buscar X1",
    description: "Entre em uma fila publica escolhendo tema, dificuldade e valor da disputa.",
    action: "Buscar rival",
    meta: "Matchmaking",
    to: "/x1",
  },
  {
    icon: "bolt",
    tone: "blue",
    title: "Criar sala",
    description: "Monte uma sala privada e compartilhe o ID para desafiar alguem direto.",
    action: "Criar X1",
    meta: "Sala privada",
    to: "/x1",
  },
  {
    icon: "trophy",
    tone: "gold",
    title: "Quiz em grupo",
    description: "Salas privadas ou publicas para competir com amigos e ranking interno.",
    action: "Entrar",
    meta: "Social",
    to: "/grupo",
  },
  {
    icon: "broadcast",
    tone: "red",
    title: "Ao vivo",
    description: "Eventos programados com placar publico, ranking em tempo real e muita pressao.",
    action: "Ver agenda",
    meta: "Proxima as 21:00",
    to: "/ao-vivo",
  },
];

const challengeCards = [
  {
    title: "Quiz relâmpago",
    label: "Popular",
    entry: "Normal",
    reward: "850 XP",
    players: "128/200",
    starts: "Agora",
    fill: 64,
    status: "Aberto",
    to: "/quiz",
  },
  {
    title: "X1 conhecimento geral",
    label: "X1",
    entry: "Medio",
    reward: "1.200 XP",
    players: "42 buscando",
    starts: "Fila rápida",
    fill: 48,
    status: "Pareando",
    to: "/x1",
  },
  {
    title: "Batalha estratégica",
    label: "Ranking",
    entry: "Dificil",
    reward: "Top 10",
    players: "41/64",
    starts: "5 min",
    fill: 72,
    status: "Quase cheia",
    to: "/ranking",
  },
  {
    title: "Quiz ao vivo das 21h",
    label: "Ao vivo",
    entry: "Evento",
    reward: "Ranking",
    players: "310 inscritos",
    starts: "21:00",
    fill: 76,
    status: "Inscrição",
    to: "/ao-vivo",
  },
];

const liveRows = [
  { room: "Sala Alpha", mode: "Quiz ao vivo", status: "310 inscritos", time: "12 min" },
  { room: "Top 50", mode: "Batalha ao vivo", status: "50 ativos", time: "agora" },
  { room: "Ana vs Leo", mode: "X1 de quiz", status: "8 x 7", time: "00:42" },
];

const safetyItems = [
  "Conta protegida antes de entrar em competicoes.",
  "Historico completo de partidas, pontos e evolucao.",
  "Suporte sempre acessivel para salas e resultados.",
];

function Icon({ name }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bolt: <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z" />,
    broadcast: (
      <>
        <path d="M4 10a8 8 0 0 1 16 0" />
        <path d="M7 13a5 5 0 0 1 10 0" />
        <circle cx="12" cy="17" r="2" />
      </>
    ),
    check: <path d="M20 7 10 17l-5-5" />,
    play: <path d="M8 5v14l11-7-11-7Z" />,
    shield: (
      <>
        <path d="M12 3 5 6v5c0 4.4 2.9 8.4 7 10 4.1-1.6 7-5.6 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M8 7H5a3 3 0 0 0 3 3" />
        <path d="M16 7h3a3 3 0 0 1-3 3" />
        <path d="M12 13v4" />
        <path d="M9 21h6" />
        <path d="M10 17h4" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.8" />
        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
        <path d="M16 12h4" />
        <path d="M4 8h16" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

export default function Dashboard() {
  return (
    <div className={styles.mainInner}>
        <section className={styles.hero} aria-label="Dashboard Zynk">
          <div className={styles.heroCopy}>
            <div className={styles.heroStatus}>
              <span className={styles.kicker}>Lobby Zynk</span>
              <span className={styles.onlineBadge}>
                <span aria-hidden="true"></span>
                1.284 online
              </span>
            </div>

            <h1>X1 de conhecimento pronto para comecar.</h1>
            <p>
              Busque um rival, crie uma sala privada ou entre por ID para competir
              com as mesmas perguntas, valor definido e resultado por desempenho.
            </p>

            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} href="/x1">
                <Icon name="play" />
                Entrar no X1
              </Link>
              <Link className={styles.secondaryAction} href="/ranking">
                <Icon name="trophy" />
                Ver ranking
              </Link>
            </div>

            <div className={styles.metricsStrip} aria-label="Resumo do lobby">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.ticketPanel} aria-label="Rodada em destaque">
            <div className={styles.ticketHeader}>
              <span>Rodada destaque</span>
              <b>Aberta agora</b>
            </div>
            <strong>Quiz ao vivo das 21h</strong>
            <p>Ranking em tempo real, perguntas sincronizadas e pontuacao por desempenho.</p>

            <dl className={styles.ticketGrid}>
              <div>
                <dt>Nivel</dt>
                <dd>Evento</dd>
              </div>
              <div>
                <dt>Jogadores</dt>
                <dd>310</dd>
              </div>
              <div>
                <dt>Pontos</dt>
                <dd>Ranking</dd>
              </div>
            </dl>

            <div className={styles.seatTrack}>
              <div>
                <span>Vagas ocupadas</span>
                <b>76%</b>
              </div>
              <span className={styles.track}>
                <span style={{ "--progress": "76%" } as CSSProperties}></span>
              </span>
            </div>

            <button className={styles.primaryAction} type="button">
              <Icon name="play" />
              Participar
            </button>
          </aside>
        </section>

        <section className={styles.featureGrid} aria-label="Modos disponíveis">
          {featureCards.map((card) => (
            <article className={styles.featureCard} key={card.title}>
              <div className={styles.featureTop}>
                <span className={`${styles.featureIcon} ${styles[card.tone]}`}>
                  <Icon name={card.icon} />
                </span>
                <span>{card.meta}</span>
              </div>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <Link href={card.to}>
                {card.action}
                <Icon name="arrow" />
              </Link>
            </article>
          ))}
        </section>

        <section className={styles.marketLayout} id="lobby">
          <div className={styles.board}>
            <div className={styles.sectionHeader}>
              <div>
                <span>Explorar</span>
                <h2>Partidas populares</h2>
              </div>
              <div className={styles.filterTabs} aria-label="Filtros do lobby">
                <button className={styles.activeTab} type="button">
                  Todos
                </button>
                <button type="button">Quiz</button>
                <button type="button">X1</button>
                <button type="button">Ao vivo</button>
              </div>
            </div>

            <div className={styles.challengeGrid}>
              {challengeCards.map((challenge) => (
                <article className={styles.challengeCard} key={challenge.title}>
                  <div className={styles.challengeTop}>
                    <span>{challenge.label}</span>
                    <b>{challenge.status}</b>
                  </div>
                  <h3>{challenge.title}</h3>

                  <dl className={styles.challengeStats}>
                    <div>
                      <dt>Nivel</dt>
                      <dd>{challenge.entry}</dd>
                    </div>
                    <div>
                      <dt>Pontos</dt>
                      <dd>{challenge.reward}</dd>
                    </div>
                    <div>
                      <dt>Jogadores</dt>
                      <dd>{challenge.players}</dd>
                    </div>
                    <div>
                      <dt>Início</dt>
                      <dd>{challenge.starts}</dd>
                    </div>
                  </dl>

                  <div className={styles.cardTrack} aria-label={`${challenge.fill}% ocupado`}>
                    <span style={{ "--progress": `${challenge.fill}%` } as CSSProperties}></span>
                  </div>

                  <Link className={styles.marketAction} href={challenge.to}>
                    Entrar
                    <Icon name="arrow" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <aside className={styles.rightRail}>
            <section className={styles.walletCard}>
              <div className={styles.railTitle}>
                <Icon name="trophy" />
                <span>Performance</span>
              </div>
              <strong>Nivel 1</strong>
              <p>Perfil inicial preparado para acompanhar acertos, sequencia, XP e posicao no ranking.</p>
              <div className={styles.walletActions}>
                <Link className={styles.primaryAction} href="/perfil">
                  Perfil
                </Link>
              </div>
            </section>

            <section className={styles.livePanel}>
              <div className={styles.railTitle}>
                <Icon name="broadcast" />
                <span>Ao vivo agora</span>
              </div>
              {liveRows.map((row) => (
                <article key={row.room}>
                  <div>
                    <strong>{row.room}</strong>
                    <p>{row.mode}</p>
                  </div>
                  <b>{row.status}</b>
                  <small>{row.time}</small>
                </article>
              ))}
            </section>

            <section className={styles.safetyPanel}>
              <div className={styles.railTitle}>
                <Icon name="shield" />
                <span>Operação segura</span>
              </div>
              <ul>
                {safetyItems.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </section>
    </div>
  );
}
