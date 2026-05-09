"use client";

import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "@/lib/navigation";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import ShellScrollbar from "./ShellScrollbar";
import styles from "./AppShell.module.css";

const SIDEBAR_STORAGE_KEY = "zynk-sidebar-open";
const SIDEBAR_SCROLL_STORAGE_KEY = "zynk-sidebar-scroll-top";
const MOBILE_BREAKPOINT = 1200;
const DEFAULT_DESKTOP_WIDTH = MOBILE_BREAKPOINT + 1;

const topNavItems = [
  { label: "Quiz", to: "/quiz", icon: "target", disabled: true },
  { label: "X1", to: "/x1", icon: "swords" },
  { label: "Ao vivo", to: "/ao-vivo", icon: "tv" },
  { label: "Ranking", to: "/ranking", icon: "trophy" },
];

const mobileNavItems = [
  { label: "Ao vivo", to: "/ao-vivo", icon: "tv" },
  { label: "Início", to: "/", icon: "home", end: true, featured: true },
  { label: "X1", to: "/x1", icon: "swords" },
  { label: "Ranking", to: "/ranking", icon: "trophy" },
];

const zynkSidebarSections = [
  {
    title: "COMPETIR",
    items: [
      { label: "Inicio", to: "/", end: true, icon: "target" },
      { label: "Quiz Padrao", to: "/quiz", icon: "zap", disabled: true },
      { label: "X1 De Jogadores", to: "/x1", icon: "swords" },
      { label: "Quiz Ao Vivo", to: "/ao-vivo", icon: "tv" },
      { label: "Quiz Em Grupo", to: "/grupo", icon: "users" },
    ],
  },
  {
    title: "EVOLUCAO",
    items: [
      { label: "Ranking Geral", to: "/ranking", icon: "trophy" },
    ],
  },
  {
    title: "CONTA",
    items: [
      { label: "Minha Conta", to: "/configuracoes", icon: "headset" },
      { label: "Historico", to: "/historico", icon: "blog" },
    ],
  },
  {
    title: "AJUDA",
    items: [
      { label: "Suporte", to: "/configuracoes", icon: "headset" },
      { label: "Central De Apoio", to: "/configuracoes", icon: "help" },
      { label: "Termos De Uso", to: "/termos-de-uso", icon: "blog" },
      { label: "Politica De Privacidade", to: "/politica-de-privacidade", icon: "checkCircle" },
    ],
  },
];

function MenuIcon({ name }) {
  const icons = {
    arrowRight: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    blog: (
      <>
        <path d="M5 4h9v16H5z" />
        <path d="M14 8h5v12h-5" />
        <path d="M8 8h3" />
        <path d="M8 12h3" />
      </>
    ),
    circle: <circle cx="12" cy="12" r="8" />,
    grid: (
      <>
        <path d="M4 4h6v6H4z" />
        <path d="M14 4h6v6h-6z" />
        <path d="M4 14h6v6H4z" />
        <path d="M14 14h6v6h-6z" />
      </>
    ),
    headset: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <path d="M4 13v4a2 2 0 0 0 2 2h2v-6H6a2 2 0 0 0-2 2Z" />
        <path d="M20 13v4a2 2 0 0 1-2 2h-2v-6h2a2 2 0 0 1 2 2Z" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.8 2.8 0 0 1 5.1 1.6c0 2.1-2.6 2.4-2.6 4.4" />
        <path d="M12 18h.01" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18" />
        <path d="M10.6 10.6A2 2 0 0 0 13.4 13.4" />
        <path d="M9.9 5.2A10.6 10.6 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.1 4.1" />
        <path d="M6.6 6.6C3.7 8.5 2 12 2 12s3.5 7 10 7a10.7 10.7 0 0 0 4.2-.8" />
      </>
    ),
    checkCircle: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12.5 2.2 2.2 4.8-5.2" />
      </>
    ),
    xMark: (
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
    message: (
      <>
        <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-5.2A7.8 7.8 0 0 1 3 12a8 8 0 0 1 18 0Z" />
        <path d="M8 11h8" />
        <path d="M8 15h5" />
      </>
    ),
    swords: (
      <>
        <path d="m4 20 7-7" />
        <path d="m13 11 7-7" />
        <path d="m14 4 6 6" />
        <path d="m20 20-7-7" />
        <path d="m11 11-7-7" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4" />
        <path d="M12 18v4" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M8 7H5a3 3 0 0 0 3 3" />
        <path d="M16 7h3a3 3 0 0 1-3 3" />
        <path d="M12 13v5" />
        <path d="M9 21h6" />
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
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    tv: (
      <>
        <path d="M4 7h16v11H4z" />
        <path d="m9 3 3 4 3-4" />
        <path d="M10 18h4" />
      </>
    ),
    zap: <path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" />,
  };

  return (
    <svg className={styles.svgIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[name] || icons.circle}
    </svg>
  );
}

export default function AppShell({ children }) {
  const sidebarScrollRef = useRef(null);
  const mainScrollRef = useRef(null);
  const [isLogged, setIsLogged] = useState(false); // Simulação de estado de login
  const [openSections, setOpenSections] = useState(() =>
    zynkSidebarSections.reduce((sections, section) => {
      sections[section.title] = true;
      return sections;
    }, {})
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [windowWidth, setWindowWidth] = useState(DEFAULT_DESKTOP_WIDTH);
  const [sidebarTooltip, setSidebarTooltip] = useState(null);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || windowWidth <= MOBILE_BREAKPOINT) {
      return;
    }

    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, sidebarOpen ? "open" : "closed");
  }, [sidebarOpen, windowWidth]);

  useEffect(() => {
    if (typeof window === "undefined" || !sidebarScrollRef.current) {
      return;
    }

    const savedScrollTop = Number(window.sessionStorage.getItem(SIDEBAR_SCROLL_STORAGE_KEY) || 0);
    window.requestAnimationFrame(() => {
      if (sidebarScrollRef.current) {
        sidebarScrollRef.current.scrollTop = savedScrollTop;
      }
    });
  }, []);

  const [helpOpen, setHelpOpen] = useState(false);
  const [authModal, setAuthModal] = useState(null); // 'login' | 'forgot' | 'register' | 'terms' | 'cancelRegister' | null
  const [authClosing, setAuthClosing] = useState(false);
  const [loginPasswordVisible, setLoginPasswordVisible] = useState(false);
  const [registerPasswordVisible, setRegisterPasswordVisible] = useState(false);
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerPasswordFocused, setRegisterPasswordFocused] = useState(false);

  const isMobile = windowWidth <= MOBILE_BREAKPOINT;
  const isTiny = windowWidth <= 420;
  const isNano = windowWidth <= 280; // Suporte para 240px
  const passwordRules = [
    {
      label: "Contém de 8 a 30 caracteres",
      valid: registerPassword.length >= 8 && registerPassword.length <= 30,
    },
    {
      label: "Contém um caractere maiúsculo e um minúsculo",
      valid: /[A-Z]/.test(registerPassword) && /[a-z]/.test(registerPassword),
    },
    {
      label: "Contém um número",
      valid: /\d/.test(registerPassword),
    },
  ];
  const showPasswordRules = authModal === "register" && (registerPasswordFocused || registerPassword.length > 0);

  // Fecha a sidebar automaticamente ao entrar em modo mobile para evitar bugs de transição
  useEffect(() => {
    if (windowWidth <= MOBILE_BREAKPOINT) {
      window.requestAnimationFrame(() => setSidebarOpen(false));
    } else {
      // No desktop, tenta recuperar o estado salvo ou mantém aberto
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      window.requestAnimationFrame(() => setSidebarOpen(saved !== "closed"));
    }
  }, [windowWidth]);

  const toggleSection = (title) => {
    if (title === "AJUDA") {
      return;
    }

    setOpenSections((sections) => ({
      ...sections,
      [title]: !sections[title],
    }));
  };

  const showSidebarTooltip = (event, label) => {
    if (sidebarOpen || windowWidth <= MOBILE_BREAKPOINT) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    setSidebarTooltip({
      label,
      top: rect.top + rect.height / 2,
    });
  };

  const hideSidebarTooltip = () => {
    setSidebarTooltip(null);
  };

  const saveSidebarScroll = () => {
    if (typeof window === "undefined" || !sidebarScrollRef.current) {
      return;
    }

    window.sessionStorage.setItem(
      SIDEBAR_SCROLL_STORAGE_KEY,
      String(sidebarScrollRef.current.scrollTop)
    );
  };

  const closeAuthModal = () => {
    setAuthClosing(true);
    window.setTimeout(() => {
      setAuthModal(null);
      setAuthClosing(false);
    }, 220);
  };

  const switchAuthModal = (modal) => {
    setAuthClosing(false);
    setAuthModal(modal);
  };

  useEffect(() => {
    if (authModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [authModal]);

  const pageClassName = [
    styles.page,
    sidebarOpen ? styles.sidebarOpen : styles.sidebarCollapsed,
    isMobile ? styles.isMobile : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={pageClassName}>
      <header className={styles.header}>
        <div className={styles.brandCluster}>
          <button
            className={styles.iconButton}
            type="button"
            onClick={() => {
              setSidebarTooltip(null);
              setSidebarOpen((open) => !open);
            }}
            aria-label={sidebarOpen ? "Fechar menu lateral" : "Abrir menu lateral"}
            aria-pressed={sidebarOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <Logo className={styles.logoLink} href="/" showName={!isMobile && !isNano} />
        </div>

        {!isMobile && (
          <nav className={styles.topNav} aria-label="Navegação principal">
            {topNavItems.map((item) => item.disabled ? (
              <button className={`${styles.topNavLink} ${styles.topNavDisabled}`} type="button" disabled key={item.label}>
                <MenuIcon name={item.icon} />
                {item.label}
                <span>Em breve</span>
              </button>
            ) : (
              <NavLink
                className={({ isActive }) =>
                  `${styles.topNavLink} ${isActive ? styles.topNavLinkActive : ""}`
                }
                href={item.to}
                key={item.label}
              >
                <MenuIcon name={item.icon} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className={styles.accountBar}>
          {isLogged ? (
            isMobile ? (
            <div className={styles.mobileAccountCluster}>
              <div className={styles.mobileBalanceBox}>R$ 0,00</div>
              <Link className={styles.mobileAddButton} href="/deposito">
                Depositar
              </Link>
              <Link className={styles.mobileUserButton} href="/configuracoes" aria-label="Minha conta">
                <MenuIcon name="user" />
              </Link>
            </div>
            ) : (
            <>
              {!isTiny && (
                <div className={styles.rankBox}>
                  <span>Iniciante</span>
                  <strong>Nível 1</strong>
                </div>
              )}
              {!isNano && (
                <button className={styles.mailButton} type="button">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>3</span>
                </button>
              )}
              <div className={styles.walletGroup}>
                <div className={styles.balanceBox}><strong>0 XP</strong></div>
                {!isNano && <Link className={styles.depositButton} href="/perfil">Perfil</Link>}
              </div>
            </>
            )
          ) : (
            <div className={styles.authActions}>
              <button
                className={`${styles.authBtn} ${styles.loginBtn}`}
                onClick={() => switchAuthModal('login')}
              >
                Entrar
              </button>
              <button
                className={`${styles.authBtn} ${styles.registerBtn}`}
                onClick={() => switchAuthModal('register')}
              >
                Cadastre-se
              </button>
            </div>
          )}
        </div>
      </header>

      <aside className={styles.sidebar} aria-label="Menu lateral">
        {isMobile && (
          <div className={styles.mobileSidebarHeader}>
            <Logo className={styles.mobileSidebarLogo} href="/" showName />
            <button
              className={styles.mobileSidebarClose}
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Fechar menu"
            >
              <MenuIcon name="xMark" />
            </button>
          </div>
        )}
        <div className={styles.sidebarScroll} ref={sidebarScrollRef} onScroll={saveSidebarScroll}>
          <div className={styles.playerBox}>
            <span>Conta ativa</span>
            <strong>Murillo</strong>
            <p>Perfil pronto para acompanhar XP, ranking e desempenho.</p>
          </div>

          {isMobile && (
            <section className={styles.sideGroup}>
              <h2>Navegação</h2>
              <nav>
                {topNavItems.map((item) => item.disabled ? (
                  <span key={item.label} className={`${styles.sideLink} ${styles.sideLinkDisabled}`}>
                    <span className={styles.menuIcon}><MenuIcon name={item.icon} /></span>
                    <span className={styles.menuLabel}>{item.label}</span>
                  </span>
                ) : (
                  <NavLink
                    key={item.label}
                    href={item.to}
                    className={styles.sideLink}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className={styles.menuIcon}><MenuIcon name={item.icon} /></span>
                    <span className={styles.menuLabel}>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </section>
          )}

          {zynkSidebarSections.map((section) => {
            const sectionIsOpen = section.title === "AJUDA" || openSections[section.title];
            const showItems = !sidebarOpen || sectionIsOpen;

            return (
              <section
                className={`${styles.sideGroup} ${sidebarOpen && !sectionIsOpen ? styles.sideGroupClosed : ""}`}
                key={section.title}
              >
                <h2>
                  {section.title === "AJUDA" ? (
                    <span className={styles.sideGroupTitle}>{section.title}</span>
                  ) : (
                    <button
                      className={styles.sideGroupToggle}
                      type="button"
                      onClick={() => toggleSection(section.title)}
                      aria-expanded={openSections[section.title]}
                      aria-controls={`sidebar-section-${section.title.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <span>{section.title}</span>
                      <span className={styles.chevron} aria-hidden="true"></span>
                    </button>
                  )}
                </h2>

                <div
                  className={styles.sideGroupPanel}
                  data-open={showItems}
                  id={`sidebar-section-${section.title.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <nav>
                    {section.items.map((item) => item.disabled ? (
                      <span
                        className={`${styles.sideLink} ${styles.sideLinkDisabled}`}
                        key={item.label}
                        onMouseEnter={(event) => showSidebarTooltip(event, `${item.label} - em breve`)}
                        onMouseLeave={hideSidebarTooltip}
                      >
                        <span className={styles.menuIcon}><MenuIcon name={item.icon} /></span>
                        <span className={styles.menuLabel}>{isNano ? item.label.slice(0, 8) : item.label}</span>
                      </span>
                    ) : (
                      <NavLink
                        className={({ isActive }) =>
                          `${styles.sideLink} ${isActive ? styles.sideLinkActive : ""
                          }`
                        }
                        href={item.to}
                        end={item.end}
                        key={item.label}
                        onClick={() => {
                          if (isMobile) {
                            setSidebarOpen(false);
                          }
                        }}
                        onMouseEnter={(event) => showSidebarTooltip(event, item.label)}
                        onMouseLeave={hideSidebarTooltip}
                        onFocus={(event) => showSidebarTooltip(event, item.label)}
                        onBlur={hideSidebarTooltip}
                      >
                        <span className={styles.menuIcon}><MenuIcon name={item.icon} /></span>
                        <span className={styles.menuLabel}>{isNano ? item.label.slice(0, 8) : item.label}</span>
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </section>
            );
          })}

          <div className={styles.sidebarNote}>
            <strong>Regras rápidas</strong>
            <p>Pontos e ranking dependem de desempenho.</p>
          </div>
        </div>
        <ShellScrollbar className={styles.sidebarScrollbar} scrollerRef={sidebarScrollRef} />
      </aside>

      <main className={styles.main} ref={mainScrollRef}>
        <div className={styles.contentFrame}>
          {children}
        </div>
        <Footer isInternal={true} />
      </main>
      <ShellScrollbar className={styles.mainScrollbar} scrollerRef={mainScrollRef} />

      {isMobile && (
        <nav className={styles.mobileBottomNav} aria-label="Navegacao mobile">
          <button
            className={`${styles.mobileNavItem} ${sidebarOpen ? styles.mobileNavItemActive : ""}`}
            type="button"
            onClick={() => {
              setSidebarTooltip(null);
              setSidebarOpen((open) => !open);
            }}
            aria-label={sidebarOpen ? "Fechar menu" : "Abrir menu"}
            aria-pressed={sidebarOpen}
          >
            <span className={styles.mobileNavIcon}><MenuIcon name="grid" /></span>
            <span className={styles.mobileNavLabel}>Menu</span>
          </button>

          {mobileNavItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `${styles.mobileNavItem} ${item.featured ? styles.mobileNavFeatured : ""} ${isActive ? styles.mobileNavItemActive : ""}`
              }
              href={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              key={item.label}
            >
              <span className={styles.mobileNavIcon}><MenuIcon name={item.icon} /></span>
              <span className={styles.mobileNavLabel}>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}

      {sidebarTooltip && (
        <div
          className={styles.sideFloatingTooltip}
          style={{ top: sidebarTooltip.top }}
          role="tooltip"
        >
          {sidebarTooltip.label}
        </div>
      )}

      {/* Auth Modals */}
      {authModal && (
        <div className={`${styles.modalOverlay} ${authClosing ? styles.modalClosing : ""}`} onClick={closeAuthModal}>
          <div
            className={`${styles.modalContent} ${authModal === "register" ? styles.registerModal : ""} ${authModal === "terms" ? styles.termsModal : ""}`}
            onClick={e => e.stopPropagation()}
          > 
            {/* HEADER DA MODAL DE TERMOS DE USO */}
            {authModal === "terms" && (
              <div className={styles.termsHeader}>
                <Logo className={styles.modalLogo} href="/" showName={true} />
                <button className={styles.closeModal} type="button" onClick={closeAuthModal} aria-label="Fechar modal">&times;</button>
              </div>
            )}

            {/* O botão de fechar original da modal, se não for a modal de termos, ou se você quiser um botão extra */}
            {authModal !== "terms" && <button className={styles.closeModal} type="button" onClick={closeAuthModal} aria-label="Fechar modal">&times;</button>}
            {authModal === "login" && (
              <div className={styles.authForm}>
                <Logo className={styles.modalLogo} href="/" showName />
                <h2 className={styles.modalTitle}>Faça login em sua conta</h2>
                <div className={styles.inputGroup}>
                  <span className={styles.floatingLabel}>CPF Ou Endereço De Email</span>
                  <input type="text" placeholder=" " />
                </div>
                <div className={styles.inputGroup}>
                  <span className={styles.floatingLabel}>Senha</span>
                  <input type={loginPasswordVisible ? "text" : "password"} placeholder=" " />
                  <button
                    className={`${styles.passwordToggle} ${loginPasswordVisible ? styles.passwordToggleActive : ""}`}
                    type="button"
                    onClick={() => setLoginPasswordVisible((visible) => !visible)}
                    aria-label={loginPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
                    aria-pressed={loginPasswordVisible}
                  >
                    <MenuIcon name={loginPasswordVisible ? "eyeOff" : "eye"} />
                  </button>
                </div>
                <button className={styles.forgotLink} type="button" onClick={() => setAuthModal("forgot")}>
                  Esqueci a minha senha
                </button>
                <button className={styles.submitAuth} onClick={() => { setIsLogged(true); setAuthModal(null); }}>
                  Entrar <span className={styles.authArrow} aria-hidden="true"><MenuIcon name="arrowRight" /></span>
                </button>
                <div className={styles.authDivider}>
                  <span>Ou</span>
                </div>
                <p className={styles.switchAuth}>
                  Não tem uma conta ainda?{" "}
                  <button type="button" onClick={() => switchAuthModal("register")}>Crie uma agora!</button>
                </p>
              </div>
            )}

            {authModal === "forgot" && (
              <div className={styles.authForm}>
                <h2 className={styles.modalTitle}>Esqueci a minha senha</h2>
                <div className={styles.inputGroup}>
                  <span className={styles.floatingLabel}>CPF Ou Endereço De Email</span>
                  <input type="text" placeholder=" " />
                </div>
                <button className={styles.submitAuth} type="button">
                  Enviar
                </button>
              </div>
            )}

            {authModal === "register" && (
              <>
                <div className={styles.authForm}>
                  <Logo className={styles.modalLogo} href="/" showName />
                  <h2 className={styles.modalTitle}>Cadastre-se na Zynk</h2>
                  <div className={styles.inputGroup}>
                    <span className={styles.floatingLabel}>Endereço De Email</span>
                    <input type="email" placeholder=" " />
                  </div>
                  <div className={styles.inputGroup}>
                    {showPasswordRules && (
                      <div className={styles.passwordRules} role="status" aria-live="polite">
                        {passwordRules.map((rule) => (
                          <span className={rule.valid ? styles.passwordRuleValid : ""} key={rule.label}>
                            <MenuIcon name={rule.valid ? "checkCircle" : "xMark"} />
                            {rule.label}
                          </span>
                        ))}
                      </div>
                    )}
                    <span className={styles.floatingLabel}>Senha</span>
                    <input
                      type={registerPasswordVisible ? "text" : "password"}
                      placeholder=" "
                      value={registerPassword}
                      onChange={(event) => setRegisterPassword(event.target.value)}
                      onFocus={() => setRegisterPasswordFocused(true)}
                      onBlur={() => setRegisterPasswordFocused(false)}
                    />
                    <button
                      className={`${styles.passwordToggle} ${registerPasswordVisible ? styles.passwordToggleActive : ""}`}
                      type="button"
                      onClick={() => setRegisterPasswordVisible((visible) => !visible)}
                      aria-label={registerPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
                      aria-pressed={registerPasswordVisible}
                    >
                      <MenuIcon name={registerPasswordVisible ? "eyeOff" : "eye"} />
                    </button>
                  </div>
                  <div className={styles.inputGroup}>
                    <span className={styles.floatingLabel}>CPF</span>
                    <input type="text" placeholder=" " />
                  </div>
                  <label className={styles.checkLine}>
                    <input type="checkbox" />
                    <span>Código (opcional)</span>
                  </label>
                  <label className={styles.checkLine}>
                    <input type="checkbox" />
                    <span>
                      Ao se inscrever você concorda com os{" "}
                      <button type="button" onClick={() => switchAuthModal("terms")}>Termos de Uso</button>
                    </span>
                  </label>
                  <button className={styles.submitAuth} onClick={() => { setIsLogged(true); setAuthModal(null); }}>
                    Comece já! <span className={styles.authArrow} aria-hidden="true"><MenuIcon name="arrowRight" /></span>
                  </button>
                  <div className={styles.authDivider}>
                    <span>Ou</span>
                  </div>
                  <p className={styles.switchAuth}>
                    já tem uma conta?{" "}
                    <button type="button" onClick={() => switchAuthModal("login")}>Entrar</button>
                  </p>
                </div>
              </>
            )}

            {authModal === "terms" && (
              <article className={styles.termsContent}>
                <p className={styles.termsEyebrow}>Legal</p>
                <h2>Termos de Uso</h2>
                <p className={styles.termsLead}>
                  Estes termos definem as regras gerais para acesso e uso do Zynk, uma
                  plataforma da Alcore para competição digital, desafios interativos e
                  experiências com recompensa baseada em desempenho.
                </p>
                <span className={styles.termsUpdated}>Atualizado em 03 de maio de 2026</span>

                <div className={styles.termsSectionList}>
                  <section>
                    <h3>1. Aceitação dos termos</h3>
                    <p>Ao acessar ou utilizar o Zynk, você concorda com estas regras de uso e com as políticas aplicáveis à plataforma. Caso não concorde, recomendamos não utilizar o sistema.</p>
                  </section>
                  <section>
                    <h3>2. Uso da plataforma</h3>
                    <p>O Zynk oferece desafios interativos, quizzes, batalhas e competições digitais baseadas em desempenho, estratégia e conhecimento. O usuário deve utilizar a plataforma de forma lícita, respeitosa e compatível com as regras de cada experiência.</p>
                  </section>
                  <section>
                    <h3>3. Conta e segurança</h3>
                    <p>O usuário é responsável por manter suas informações de acesso protegidas e por todas as atividades realizadas em sua conta. Qualquer uso indevido deve ser comunicado aos canais oficiais do Zynk.</p>
                  </section>
                  <section>
                    <h3>4. Verificação cadastral</h3>
                    <p>Para usar saldo, depósitos, saques ou desafios pagos, o Zynk pode exigir validação de identidade, confirmação de titularidade e atualização cadastral quando necessário.</p>
                  </section>
                  <section>
                    <h3>5. Depósitos, saldo e saques</h3>
                    <p>O saldo pode ser usado para participar de experiências dentro da plataforma. Depósitos e saques devem ser feitos por meios autorizados e vinculados ao titular da conta. Operações podem ficar em análise quando houver inconsistência, suspeita de fraude ou uso indevido.</p>
                  </section>
                  <section>
                    <h3>6. Rankings e resultados</h3>
                    <p>Rankings e resultados seguem criterios informados em cada partida. Resultados podem ser revisados quando houver suspeita de fraude, abuso, falha tecnica ou violacao das regras.</p>
                  </section>
                  <section>
                    <h3>7. Condutas proibidas</h3>
                    <p>Não é permitido manipular resultados, automatizar participações, explorar falhas, criar contas falsas, violar direitos de terceiros ou prejudicar a experiência de outros usuários.</p>
                  </section>
                  <section>
                    <h3>8. Alterações</h3>
                    <p>A Alcore pode atualizar estes termos para refletir melhorias do Zynk, novas funcionalidades ou exigências legais. A versão vigente será sempre disponibilizada nesta página.</p>
                  </section>
                </div>
              </article>
            )}
          </div>
        </div>
      )}

      <div className={styles.helpWidget}>
        {helpOpen && (
          <section className={styles.helpPanel} aria-label="Ajuda">
            <header>
              <strong>Ajuda</strong>
              <button type="button" onClick={() => setHelpOpen(false)} aria-label="Fechar ajuda">
                -
              </button>
            </header>
            <button type="button">
              <span>Chat em tempo real</span>
              <small>Fale com o suporte agora</small>
            </button>
            <button type="button">
              <span>Deixar uma mensagem</span>
              <small>Receba retorno no seu e-mail</small>
            </button>
            <textarea placeholder="Descreva sua dúvida..." rows={4}></textarea>
            <button className={styles.sendButton} type="button">
              Enviar mensagem
            </button>
          </section>
        )}
        <button
          className={styles.helpButton}
          type="button"
          onClick={() => setHelpOpen((open) => !open)}
          aria-label={helpOpen ? "Fechar ajuda" : "Abrir ajuda"}
          aria-expanded={helpOpen}
        >
          <MenuIcon name="message" />
        </button>
      </div>
    </div>
  );
}
