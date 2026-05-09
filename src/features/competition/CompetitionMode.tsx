"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import styles from "./CompetitionMode.module.css";

const quizThemes = [
  {
    id: "geral",
    title: "Conhecimento geral",
    description: "Perguntas misturando mundo, ciencia, logica e cotidiano.",
  },
  {
    id: "tecnologia",
    title: "Tecnologia",
    description: "Internet, IA, sistemas, seguranca digital e cultura tech.",
  },
  {
    id: "cultura",
    title: "Cultura digital",
    description: "Games, redes, comportamento online e entretenimento.",
  },
  {
    id: "aleatorio",
    title: "Aleatorio",
    description: "Uma rodada misturada para testar adaptacao.",
  },
];

const quizDifficulties = {
  facil: {
    title: "Facil",
    questions: 3,
    seconds: 25,
    points: 100,
    winNeeded: 2,
    description: "Mais tempo para pensar e perguntas de aquecimento.",
  },
  normal: {
    title: "Normal",
    questions: 4,
    seconds: 18,
    points: 160,
    winNeeded: 3,
    description: "Ritmo competitivo equilibrado para treino diario.",
  },
  dificil: {
    title: "Dificil",
    questions: 5,
    seconds: 12,
    points: 240,
    winNeeded: 4,
    description: "Pouco tempo, perguntas mais especificas e mais XP.",
  },
};

const quizQuestionBank = [
  {
    id: "geral-facil-1",
    theme: "geral",
    difficulty: "facil",
    question: "Qual planeta e conhecido como planeta vermelho?",
    options: ["Venus", "Marte", "Jupiter", "Mercurio"],
    answer: 1,
    explanation: "Marte recebe esse apelido por causa da aparencia avermelhada de sua superficie.",
  },
  {
    id: "geral-facil-2",
    theme: "geral",
    difficulty: "facil",
    question: "Quantos continentes existem no modelo mais usado no Brasil?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "O modelo comum no Brasil considera America, Europa, Asia, Africa, Oceania e Antartida.",
  },
  {
    id: "geral-facil-3",
    theme: "geral",
    difficulty: "facil",
    question: "Qual orgao bombeia sangue pelo corpo humano?",
    options: ["Pulmao", "Rim", "Coracao", "Figado"],
    answer: 2,
    explanation: "O coracao impulsiona o sangue pelo sistema circulatorio.",
  },
  {
    id: "geral-normal-1",
    theme: "geral",
    difficulty: "normal",
    question: "Em logica, o que significa uma conclusao valida?",
    options: ["Sempre popular", "Segue das premissas", "E uma opiniao", "Tem muitas palavras"],
    answer: 1,
    explanation: "Uma conclusao valida decorre das premissas dentro da estrutura do argumento.",
  },
  {
    id: "geral-normal-2",
    theme: "geral",
    difficulty: "normal",
    question: "Qual unidade mede frequencia?",
    options: ["Newton", "Hertz", "Joule", "Pascal"],
    answer: 1,
    explanation: "Hertz mede ciclos por segundo, ou seja, frequencia.",
  },
  {
    id: "geral-normal-3",
    theme: "geral",
    difficulty: "normal",
    question: "Qual destes e um exemplo de pensamento estrategico?",
    options: ["Responder sem ler", "Planejar antes de agir", "Ignorar dados", "Copiar aleatoriamente"],
    answer: 1,
    explanation: "Estrategia envolve analisar contexto, escolher prioridade e agir com intencao.",
  },
  {
    id: "geral-normal-4",
    theme: "geral",
    difficulty: "normal",
    question: "O que e uma hipotse testavel?",
    options: ["Uma ideia que pode ser verificada", "Uma regra de jogo", "Uma senha", "Um palpite impossivel"],
    answer: 0,
    explanation: "Uma hipotese testavel pode ser avaliada por observacao, experimento ou dados.",
  },
  {
    id: "geral-dificil-1",
    theme: "geral",
    difficulty: "dificil",
    question: "Qual conceito descreve uma decisao boa mesmo com informacao incompleta?",
    options: ["Heuristica", "Paradoxo visual", "Sorte pura", "Memorizacao"],
    answer: 0,
    explanation: "Heuristicas sao atalhos de decisao uteis quando ha tempo ou informacao limitados.",
  },
  {
    id: "geral-dificil-2",
    theme: "geral",
    difficulty: "dificil",
    question: "Em estatistica, o que a mediana representa?",
    options: ["Valor mais frequente", "Soma total", "Valor central ordenado", "Maior valor"],
    answer: 2,
    explanation: "A mediana e o valor central quando os dados estao ordenados.",
  },
  {
    id: "geral-dificil-3",
    theme: "geral",
    difficulty: "dificil",
    question: "Qual vies faz alguem buscar so dados que reforcam sua opiniao?",
    options: ["Ancoragem", "Confirmacao", "Aversao a perda", "Disponibilidade"],
    answer: 1,
    explanation: "O vies de confirmacao leva a pessoa a favorecer informacoes que confirmam crencas previas.",
  },
  {
    id: "geral-dificil-4",
    theme: "geral",
    difficulty: "dificil",
    question: "Qual e o melhor criterio para priorizar uma resposta em quiz com tempo curto?",
    options: ["Chutar sempre", "Eliminar alternativas ruins", "Trocar no final", "Ignorar a pergunta"],
    answer: 1,
    explanation: "Eliminar alternativas reduz risco e aumenta a chance de acerto sob pressao.",
  },
  {
    id: "geral-dificil-5",
    theme: "geral",
    difficulty: "dificil",
    question: "O que significa consistencia em desempenho competitivo?",
    options: ["Ganhar uma vez", "Manter bons resultados", "Jogar sem meta", "Evitar desafios"],
    answer: 1,
    explanation: "Consistencia e manter desempenho forte ao longo de varias rodadas.",
  },
  {
    id: "tecnologia-facil-1",
    theme: "tecnologia",
    difficulty: "facil",
    question: "O que significa URL?",
    options: ["Endereco de recurso na web", "Tipo de bateria", "Nome de processador", "Arquivo de imagem"],
    answer: 0,
    explanation: "URL e o endereco usado para localizar recursos na internet.",
  },
  {
    id: "tecnologia-facil-2",
    theme: "tecnologia",
    difficulty: "facil",
    question: "Qual destes e um navegador web?",
    options: ["Chrome", "Excel", "Photoshop", "Bluetooth"],
    answer: 0,
    explanation: "Chrome e um navegador usado para acessar paginas da web.",
  },
  {
    id: "tecnologia-facil-3",
    theme: "tecnologia",
    difficulty: "facil",
    question: "Para que serve uma senha forte?",
    options: ["Deixar a tela colorida", "Proteger acesso", "Aumentar volume", "Baixar energia"],
    answer: 1,
    explanation: "Senhas fortes reduzem o risco de acesso indevido.",
  },
  {
    id: "tecnologia-normal-1",
    theme: "tecnologia",
    difficulty: "normal",
    question: "Qual protocolo e usado para paginas web seguras?",
    options: ["FTP", "HTTPS", "SMTP", "USB"],
    answer: 1,
    explanation: "HTTPS adiciona camada de seguranca ao trafego web.",
  },
  {
    id: "tecnologia-normal-2",
    theme: "tecnologia",
    difficulty: "normal",
    question: "O que e cache em sistemas digitais?",
    options: ["Memoria temporaria", "Virus", "Cabo de rede", "Formato de audio"],
    answer: 0,
    explanation: "Cache guarda dados temporarios para acelerar acessos futuros.",
  },
  {
    id: "tecnologia-normal-3",
    theme: "tecnologia",
    difficulty: "normal",
    question: "Em IA, o que um modelo faz ao inferir?",
    options: ["Carrega bateria", "Gera uma saida com base nos dados", "Troca monitor", "Remove internet"],
    answer: 1,
    explanation: "Inferencia e o uso do modelo treinado para produzir respostas ou previsoes.",
  },
  {
    id: "tecnologia-normal-4",
    theme: "tecnologia",
    difficulty: "normal",
    question: "Qual pratica ajuda contra phishing?",
    options: ["Clicar rapido", "Conferir remetente e link", "Reusar senha", "Desativar alertas"],
    answer: 1,
    explanation: "Verificar remetente, dominio e contexto evita golpes por links falsos.",
  },
  {
    id: "tecnologia-dificil-1",
    theme: "tecnologia",
    difficulty: "dificil",
    question: "Qual estrutura permite buscar dados por chave com alta eficiencia media?",
    options: ["Hash map", "Fila simples", "Imagem PNG", "Loop infinito"],
    answer: 0,
    explanation: "Hash maps associam chaves a valores e costumam ter busca media muito rapida.",
  },
  {
    id: "tecnologia-dificil-2",
    theme: "tecnologia",
    difficulty: "dificil",
    question: "O que e latencia em uma rede?",
    options: ["Tempo de resposta", "Tamanho da fonte", "Cor do cabo", "Numero de abas"],
    answer: 0,
    explanation: "Latencia e o atraso entre uma requisicao e sua resposta.",
  },
  {
    id: "tecnologia-dificil-3",
    theme: "tecnologia",
    difficulty: "dificil",
    question: "Qual termo descreve dividir uma aplicacao em partes independentes?",
    options: ["Modularizacao", "Pixelacao", "Compactacao visual", "Renderizacao manual"],
    answer: 0,
    explanation: "Modularizacao separa responsabilidades para facilitar manutencao e evolucao.",
  },
  {
    id: "tecnologia-dificil-4",
    theme: "tecnologia",
    difficulty: "dificil",
    question: "Qual risco aumenta quando uma API nao valida entrada?",
    options: ["Interface bonita", "Vulnerabilidades", "Mais contraste", "Menos memoria visual"],
    answer: 1,
    explanation: "Validar entrada reduz riscos como injecao, dados invalidos e abuso.",
  },
  {
    id: "tecnologia-dificil-5",
    theme: "tecnologia",
    difficulty: "dificil",
    question: "O que mede throughput?",
    options: ["Quantidade processada por tempo", "Brilho da tela", "Altura do teclado", "Numero de icones"],
    answer: 0,
    explanation: "Throughput indica volume de trabalho ou dados processados em determinado tempo.",
  },
  {
    id: "cultura-facil-1",
    theme: "cultura",
    difficulty: "facil",
    question: "O que e um avatar em ambiente digital?",
    options: ["Representacao do usuario", "Cabo USB", "Senha numerica", "Tipo de bateria"],
    answer: 0,
    explanation: "Avatar e uma representacao visual ou simbolica do usuario.",
  },
  {
    id: "cultura-facil-2",
    theme: "cultura",
    difficulty: "facil",
    question: "O que significa ranking?",
    options: ["Lista ordenada por desempenho", "Mensagem privada", "Tema escuro", "Arquivo zip"],
    answer: 0,
    explanation: "Ranking ordena participantes por criterio de pontuacao ou desempenho.",
  },
  {
    id: "cultura-facil-3",
    theme: "cultura",
    difficulty: "facil",
    question: "Em jogos, o que e XP?",
    options: ["Experiencia/progresso", "Erro de tela", "Tipo de mouse", "Codigo postal"],
    answer: 0,
    explanation: "XP costuma representar experiencia acumulada e progressao.",
  },
  {
    id: "cultura-normal-1",
    theme: "cultura",
    difficulty: "normal",
    question: "O que torna um desafio diario eficiente para engajamento?",
    options: ["Meta clara e retorno frequente", "Texto escondido", "Sem recompensa", "Sem feedback"],
    answer: 0,
    explanation: "Metas claras e feedback recorrente ajudam o usuario a voltar e evoluir.",
  },
  {
    id: "cultura-normal-2",
    theme: "cultura",
    difficulty: "normal",
    question: "Qual conceito descreve competir com amigos em uma sala fechada?",
    options: ["Grupo privado", "Cache local", "Modo offline forcado", "Backup automatico"],
    answer: 0,
    explanation: "Sala privada cria uma experiencia social controlada por convite.",
  },
  {
    id: "cultura-normal-3",
    theme: "cultura",
    difficulty: "normal",
    question: "Em plataformas competitivas, por que feedback rapido importa?",
    options: ["Aumenta clareza da evolucao", "Remove regras", "Impede ranking", "Apaga resultados"],
    answer: 0,
    explanation: "Feedback rapido deixa claro o impacto da acao e incentiva melhora.",
  },
  {
    id: "cultura-normal-4",
    theme: "cultura",
    difficulty: "normal",
    question: "O que significa comunidade ativa em um app competitivo?",
    options: ["Usuarios participando com frequencia", "Tela sem botoes", "Conta bloqueada", "Servidor desligado"],
    answer: 0,
    explanation: "Comunidade ativa tem jogadores voltando, disputando e interagindo.",
  },
  {
    id: "cultura-dificil-1",
    theme: "cultura",
    difficulty: "dificil",
    question: "Qual mecanica melhora retencao sem depender apenas de premio?",
    options: ["Progressao visivel", "Fila confusa", "Resultado oculto", "Pergunta repetida sempre"],
    answer: 0,
    explanation: "Progressao visivel mostra evolucao e cria motivacao intrinseca.",
  },
  {
    id: "cultura-dificil-2",
    theme: "cultura",
    difficulty: "dificil",
    question: "Em uma competicao justa, por que perguntas iguais no X1 importam?",
    options: ["Controlam a comparacao", "Diminuem a tela", "Mudam o idioma", "Apagam o placar"],
    answer: 0,
    explanation: "Mesmas perguntas tornam a comparacao de desempenho mais justa.",
  },
  {
    id: "cultura-dificil-3",
    theme: "cultura",
    difficulty: "dificil",
    question: "Qual indicador combina velocidade e precisao?",
    options: ["Performance", "Cor de fundo", "Volume", "Tamanho do avatar"],
    answer: 0,
    explanation: "Performance pode ponderar acertos, tempo e consistencia.",
  },
  {
    id: "cultura-dificil-4",
    theme: "cultura",
    difficulty: "dificil",
    question: "Qual e o risco de ranking sem criterios claros?",
    options: ["Perda de confianca", "Mais transparencia", "Melhor acessibilidade", "Menos duvidas"],
    answer: 0,
    explanation: "Criterios confusos reduzem confianca nos resultados.",
  },
  {
    id: "cultura-dificil-5",
    theme: "cultura",
    difficulty: "dificil",
    question: "O que uma temporada competitiva organiza?",
    options: ["Ciclo de disputas e recompensas", "Fonte do sistema", "Senha do usuario", "Resolucao da tela"],
    answer: 0,
    explanation: "Temporadas agrupam progresso, metas, ranking e recompensas por periodo.",
  },
];

const modeContent = {
  quiz: {
    eyebrow: "Base do Zynk",
    title: "Quiz Padrao",
    description:
      "Treine em rodadas rapidas por tema, melhore sua consistencia e ganhe ritmo antes de entrar em modos competitivos.",
    primary: "Iniciar rodada",
    secondary: "Escolher tema",
    status: "12 temas ativos",
    statOne: ["Perguntas", "10 por rodada"],
    statTwo: ["Tempo", "15s por pergunta"],
    statThree: ["Pontuacao", "acerto + velocidade"],
    cards: [
      ["Conhecimento geral", "Mistura equilibrada para aquecer o jogador."],
      ["Tecnologia", "Perguntas sobre internet, IA, hardware e cultura digital."],
      ["Aleatorio", "Modo misturado para quem quer imprevisibilidade."],
    ],
    timeline: ["Escolha tema", "Responda rapido", "Compare desempenho"],
  },
  x1: {
    eyebrow: "Competicao direta",
    title: "X1 De Jogadores",
    description:
      "Voce contra outro jogador, mesmas perguntas, placar limpo e vitoria por desempenho real.",
    primary: "Buscar rival",
    secondary: "Criar convite",
    status: "48 jogadores procurando",
    statOne: ["Formato", "1 contra 1"],
    statTwo: ["Rodada", "7 perguntas"],
    statThree: ["Criterio", "pontos + desempate"],
    cards: [
      ["Matchmaking rapido", "Pareamento por nivel para manter a disputa justa."],
      ["Convite privado", "Envie uma sala para desafiar um amigo."],
      ["Historico X1", "Veja sequencia de vitorias e rivais recentes."],
    ],
    timeline: ["Entrar na fila", "Responder juntos", "Validar vencedor"],
  },
  live: {
    eyebrow: "Evento em tempo real",
    title: "Quiz Ao Vivo",
    description:
      "Centenas de jogadores respondem juntos, ranking atualiza a cada pergunta e o evento vira uma corrida de performance.",
    primary: "Entrar no evento",
    secondary: "Ver agenda",
    status: "Proximo evento 21:00",
    statOne: ["Jogadores", "1.284 online"],
    statTwo: ["Ranking", "tempo real"],
    statThree: ["Modo", "pontuacao continua"],
    cards: [
      ["Evento principal", "Rodadas programadas com sala aberta para todos."],
      ["Eliminacao", "Variacao futura para cortar os ultimos colocados."],
      ["Chat da sala", "Espaco social para acompanhar a pressao da rodada."],
    ],
    timeline: ["Inscricao", "Contagem ao vivo", "Ranking final"],
  },
  group: {
    eyebrow: "Experiencia social",
    title: "Quiz Em Grupo",
    description:
      "Crie salas privadas, chame amigos e acompanhe um ranking interno feito para competicao leve e recorrente.",
    primary: "Criar sala",
    secondary: "Entrar com codigo",
    status: "Salas privadas ativas",
    statOne: ["Sala", "ate 20 jogadores"],
    statTwo: ["Controle", "privado ou publico"],
    statThree: ["Ranking", "interno"],
    cards: [
      ["Codigo de convite", "Compartilhe uma sala com amigos ou comunidade."],
      ["Temas da sala", "Defina assunto, dificuldade e quantidade de perguntas."],
      ["Revanche", "Reinicie a disputa mantendo os mesmos participantes."],
    ],
    timeline: ["Criar sala", "Convidar jogadores", "Disputar ranking"],
  },
  ranking: {
    eyebrow: "Evolucao",
    title: "Ranking Geral",
    description:
      "Acompanhe posicao, consistencia, aproveitamento e progresso do jogador dentro do ecossistema Zynk.",
    primary: "Ver minha posicao",
    secondary: "Filtrar temporada",
    status: "Temporada Beta",
    statOne: ["Top", "100 jogadores"],
    statTwo: ["Ciclo", "semanal"],
    statThree: ["Criterio", "desempenho"],
    cards: [
      ["Aproveitamento", "Percentual de acertos ponderado por dificuldade."],
      ["Consistencia", "Frequencia e estabilidade ao longo das rodadas."],
      ["Performance", "Velocidade, precisao e resultado contra adversarios."],
    ],
    timeline: ["Jogar", "Pontuar", "Subir ranking"],
  },
};

const leaderboardRows = [
  ["1", "Nexus", "94%", "12.840"],
  ["2", "Murillo", "91%", "11.620"],
  ["3", "Luna", "89%", "10.980"],
  ["4", "Kairo", "86%", "10.240"],
];

const x1Themes = [
  { id: "geral", title: "Conhecimento geral", pool: "120 perguntas" },
  { id: "tecnologia", title: "Tecnologia", pool: "86 perguntas" },
  { id: "cultura", title: "Cultura digital", pool: "74 perguntas" },
  { id: "misto", title: "Misto competitivo", pool: "Todas as bases" },
];

const x1Difficulties = [
  { id: "normal", title: "Normal", detail: "5 perguntas / 18s", multiplier: "1x", questionTotal: 5, seconds: 18 },
  { id: "dificil", title: "Dificil", detail: "7 perguntas / 14s", multiplier: "1.4x", questionTotal: 7, seconds: 14 },
  { id: "expert", title: "Expert", detail: "9 perguntas / 10s", multiplier: "2x", questionTotal: 9, seconds: 10 },
];

const x1StakeOptions = [
  { value: "2", label: "R$ 2", tone: "Treino" },
  { value: "5", label: "R$ 5", tone: "Rapido" },
  { value: "10", label: "R$ 10", tone: "Competitivo" },
  { value: "25", label: "R$ 25", tone: "Alta pressao" },
];

const x1LiveRooms = [
  { room: "ZX-9142", players: "Luna vs Kairo", stake: "R$ 10", status: "Pergunta 4/7" },
  { room: "ZX-7081", players: "Nexus vs Bruna", stake: "R$ 25", status: "Finalizando" },
  { room: "ZX-3026", players: "Rafa vs Theo", stake: "R$ 5", status: "Aguardando" },
];

function Icon({ name }) {
  const icons = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="M20 7 10 17l-5-5" />,
    copy: (
      <>
        <path d="M8 8h11v11H8z" />
        <path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    pulse: (
      <>
        <path d="M4 12h4l2-6 4 12 2-6h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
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
      </>
    ),
    volume: (
      <>
        <path d="M4 9v6h4l5 4V5L8 9H4Z" />
        <path d="M17 9a4 4 0 0 1 0 6" />
        <path d="M19.5 6.5a8 8 0 0 1 0 11" />
      </>
    ),
    volumeOff: (
      <>
        <path d="M4 9v6h4l5 4V5L8 9H4Z" />
        <path d="m17 9 4 4" />
        <path d="m21 9-4 4" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[name] || icons.target}
    </svg>
  );
}

function X1Arena() {
  const [tab, setTab] = useState("buscar");
  const [theme, setTheme] = useState("geral");
  const [difficulty, setDifficulty] = useState("normal");
  const [stake, setStake] = useState("5");
  const [roomId, setRoomId] = useState("");
  const [createdRoom, setCreatedRoom] = useState("");
  const [matchState, setMatchState] = useState("idle");
  const [duelStage, setDuelStage] = useState("setup");
  const [duelSource, setDuelSource] = useState("publico");
  const [duelIndex, setDuelIndex] = useState(0);
  const [duelAnswers, setDuelAnswers] = useState([]);
  const [selectedDuelOption, setSelectedDuelOption] = useState(null);
  const [duelLocked, setDuelLocked] = useState(false);

  const selectedTheme = x1Themes.find((item) => item.id === theme);
  const selectedDifficulty = x1Difficulties.find((item) => item.id === difficulty);
  const numericStake = Number(String(stake).replace(",", "."));
  const validStake = Number.isFinite(numericStake) && numericStake >= 2;
  const normalizedStake = validStake ? numericStake : 2;
  const selectedStake = x1StakeOptions.find((item) => Number(item.value) === normalizedStake);
  const potentialReward = normalizedStake * 2;
  const stakeDisplay = normalizedStake.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const rewardDisplay = potentialReward.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const duelDifficulty = difficulty === "normal" ? "normal" : "dificil";
  const duelQuestions = useMemo(() => {
    const basePool = quizQuestionBank.filter(
      (question) =>
        question.difficulty === duelDifficulty &&
        (theme === "misto" || question.theme === theme)
    );
    const safePool = basePool.length
      ? basePool
      : quizQuestionBank.filter((question) => question.difficulty === duelDifficulty);
    const expandedPool = Array.from(
      { length: selectedDifficulty.questionTotal },
      (_, index) => safePool[index % safePool.length]
    );

    return expandedPool.map((question, index) => ({ ...question, duelId: `${question.id}-${index}` }));
  }, [duelDifficulty, selectedDifficulty.questionTotal, theme]);
  const currentDuelQuestion = duelQuestions[duelIndex];
  const playerScore = duelAnswers.filter((answer) => answer.correct).length;
  const rivalScore = duelAnswers.reduce((total, answer, index) => {
    const rivalCorrect = difficulty === "expert" ? index % 3 !== 0 : index % 2 === 0;
    return total + (rivalCorrect ? 1 : 0);
  }, 0);
  const duelFinished = duelStage === "finished";
  const duelWon = playerScore >= rivalScore;

  const formatStakeInput = () => {
    if (!validStake) {
      setStake("2");
      return;
    }

    setStake(String(normalizedStake));
  };

  const enterDuel = (source) => {
    if (!validStake) {
      setStake("2");
      return;
    }

    setDuelSource(source);
    setDuelStage("playing");
    setDuelIndex(0);
    setDuelAnswers([]);
    setSelectedDuelOption(null);
    setDuelLocked(false);
    setMatchState("idle");
  };

  const startSearch = () => {
    if (matchState === "found") {
      enterDuel("publico");
      return;
    }

    if (!validStake) {
      setStake("2");
      return;
    }

    setMatchState("searching");
    window.setTimeout(() => {
      setMatchState("found");
    }, 1400);
  };

  const createRoom = () => {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    setCreatedRoom(`ZX-${suffix}`);
    setTab("criar");
  };

  const handleDuelAnswer = (optionIndex) => {
    if (duelLocked || !currentDuelQuestion) return;

    setSelectedDuelOption(optionIndex);
    setDuelLocked(true);
    setDuelAnswers((current) => [
      ...current,
      {
        questionId: currentDuelQuestion.duelId,
        correct: optionIndex === currentDuelQuestion.answer,
      },
    ]);
  };

  const goNextDuelQuestion = () => {
    if (duelIndex + 1 >= duelQuestions.length) {
      setDuelStage("finished");
      return;
    }

    setDuelIndex((current) => current + 1);
    setSelectedDuelOption(null);
    setDuelLocked(false);
  };

  if (duelStage !== "setup") {
    return (
      <div className={styles.x1Page}>
        <section className={styles.x1DuelShell}>
          <header className={styles.x1DuelHeader}>
            <button className={styles.x1GhostButton} type="button" onClick={() => setDuelStage("setup")}>
              <Icon name="arrow" />
              Voltar ao X1
            </button>
            <div>
              <span>{duelSource === "sala" ? createdRoom || roomId || "Sala privada" : "Duelo publico"}</span>
              <strong>{selectedTheme.title} / {selectedDifficulty.title} / {stakeDisplay}</strong>
            </div>
            <b>{duelFinished ? "Finalizado" : `Pergunta ${duelIndex + 1}/${duelQuestions.length}`}</b>
          </header>

          <div className={styles.x1ScoreBoard}>
            <article>
              <span>Voce</span>
              <strong>{playerScore}</strong>
              <small>{duelFinished && duelWon ? "Vencedor" : "Player 01"}</small>
            </article>
            <div>VS</div>
            <article>
              <span>Rival</span>
              <strong>{rivalScore}</strong>
              <small>{duelFinished && !duelWon ? "Vencedor" : "Nexus"}</small>
            </article>
          </div>

          {!duelFinished && currentDuelQuestion && (
            <div className={styles.x1DuelQuestion}>
              <div className={styles.x1DuelMeta}>
                <span>Tempo por pergunta</span>
                <strong>{selectedDifficulty.seconds}s</strong>
              </div>
              <h1>{currentDuelQuestion.question}</h1>
              <div className={styles.x1DuelAnswers}>
                {currentDuelQuestion.options.map((option, index) => {
                  const isCorrect = index === currentDuelQuestion.answer;
                  const isSelected = selectedDuelOption === index;
                  const answerClass = duelLocked && isCorrect
                    ? styles.x1DuelAnswerCorrect
                    : duelLocked && isSelected
                      ? styles.x1DuelAnswerWrong
                      : "";

                  return (
                    <button
                      className={answerClass}
                      type="button"
                      onClick={() => handleDuelAnswer(index)}
                      disabled={duelLocked}
                      key={`${currentDuelQuestion.duelId}-${option}`}
                    >
                      <b>{String.fromCharCode(65 + index)}</b>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
              <button className={styles.x1PrimaryButton} type="button" onClick={goNextDuelQuestion} disabled={!duelLocked}>
                {duelIndex + 1 >= duelQuestions.length ? "Ver resultado" : "Proxima pergunta"}
              </button>
            </div>
          )}

          {duelFinished && (
            <div className={styles.x1DuelResult}>
              <span>Resultado da disputa</span>
              <h1>{duelWon ? "Voce venceu o X1." : "Voce perdeu por pouco."}</h1>
              <p>
                Placar final {playerScore} x {rivalScore}. Premio simulado do vencedor:
                {" "}{rewardDisplay}.
              </p>
              <div>
                <button className={styles.x1PrimaryButton} type="button" onClick={() => enterDuel(duelSource)}>
                  Jogar novamente
                </button>
                <button className={styles.x1GhostButton} type="button" onClick={() => setDuelStage("setup")}>
                  Ajustar X1
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className={styles.x1Page}>
      <section className={styles.x1Hero}>
        <div className={styles.x1HeroVisual}>
          <div className={styles.x1Glow} aria-hidden="true"></div>
          <div className={styles.x1Versus}>
            <article>
              <span>Voce</span>
              <strong>Player 01</strong>
              <b>Nivel 1</b>
            </article>
            <div>VS</div>
            <article>
              <span>Rival</span>
              <strong>{matchState === "found" ? "Nexus" : "Aguardando"}</strong>
              <b>{matchState === "found" ? "Nivel 3" : "Matchmaking"}</b>
            </article>
          </div>
          <div className={styles.x1HeroCopy}>
            <span>X1 Arena</span>
            <h1>Duelo direto de conhecimento.</h1>
            <p>
              Configure tema, dificuldade e valor da disputa. Busque um rival publico
              ou crie uma sala privada para desafiar alguem por ID.
            </p>
          </div>
        </div>

        <aside className={styles.x1ControlPanel}>
          <div className={styles.x1Tabs}>
            <button className={tab === "buscar" ? styles.x1TabActive : ""} type="button" onClick={() => setTab("buscar")}>
              <Icon name="search" />
              Buscar
            </button>
            <button className={tab === "criar" ? styles.x1TabActive : ""} type="button" onClick={() => setTab("criar")}>
              <Icon name="plus" />
              Criar sala
            </button>
            <button className={tab === "entrar" ? styles.x1TabActive : ""} type="button" onClick={() => setTab("entrar")}>
              <Icon name="copy" />
              Entrar por ID
            </button>
          </div>

          <div className={styles.x1PanelBody}>
            <div className={styles.x1FieldGroup}>
              <span>Tema</span>
              <label className={styles.x1SelectField}>
                <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                  {x1Themes.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
                <small>{selectedTheme.pool}</small>
              </label>
            </div>

            <div className={styles.x1FieldGroup}>
              <span>Dificuldade</span>
              <label className={styles.x1SelectField}>
                <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                  {x1Difficulties.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
                <small>{selectedDifficulty.detail} / Multiplicador {selectedDifficulty.multiplier}</small>
              </label>
            </div>

            <div className={styles.x1FieldGroup}>
              <span>Valor da disputa</span>
              <label className={styles.x1StakeInput}>
                <small>Valor personalizado minimo de R$ 2,00</small>
                <input
                  type="number"
                  min="2"
                  step="0.5"
                  value={stake}
                  onBlur={formatStakeInput}
                  onChange={(event) => setStake(event.target.value)}
                  placeholder="2,00"
                />
              </label>
              <div className={styles.x1StakeGrid}>
                {x1StakeOptions.map((item) => (
                  <button
                    className={Number(item.value) === normalizedStake ? styles.x1ChoiceActive : ""}
                    type="button"
                    onClick={() => setStake(item.value)}
                    key={item.value}
                  >
                    <strong>{item.label}</strong>
                    <small>{item.tone}</small>
                  </button>
                ))}
              </div>
            </div>

            {tab === "buscar" && (
              <div className={styles.x1ActionBox}>
                <div>
                  <span>Busca publica</span>
                  <strong>{matchState === "searching" ? "Procurando rival..." : matchState === "found" ? "Rival encontrado" : "Pronto para buscar"}</strong>
                  <p>Entrada {stakeDisplay}, potencial {rewardDisplay} para o vencedor.</p>
                </div>
                <button className={styles.x1PrimaryButton} type="button" onClick={startSearch} disabled={!validStake || matchState === "searching"}>
                  <Icon name="swords" />
                  {matchState === "searching" ? "Buscando..." : matchState === "found" ? "Entrar no duelo" : "Buscar X1"}
                </button>
              </div>
            )}

            {tab === "criar" && (
              <div className={styles.x1ActionBox}>
                <div>
                  <span>Sala privada</span>
                  <strong>{createdRoom || "Crie um ID para compartilhar"}</strong>
                  <p>Quem entrar pelo ID joga com o mesmo tema, dificuldade e valor.</p>
                </div>
                <button className={styles.x1PrimaryButton} type="button" onClick={createdRoom ? () => enterDuel("sala") : createRoom} disabled={!validStake}>
                  <Icon name="plus" />
                  {createdRoom ? "Iniciar sala teste" : "Criar sala"}
                </button>
                {createdRoom && (
                  <button className={styles.x1GhostButton} type="button" onClick={createRoom}>
                    Gerar novo ID
                  </button>
                )}
              </div>
            )}

            {tab === "entrar" && (
              <div className={styles.x1ActionBox}>
                <label className={styles.x1RoomInput}>
                  <span>ID da sala</span>
                  <input
                    value={roomId}
                    onChange={(event) => setRoomId(event.target.value.toUpperCase())}
                    placeholder="ZX-0000"
                  />
                </label>
                <button
                  className={styles.x1PrimaryButton}
                  type="button"
                  onClick={() => enterDuel("sala")}
                  disabled={!roomId.trim() || !validStake}
                >
                  <Icon name="arrow" />
                  Entrar na sala
                </button>
              </div>
            )}
          </div>
        </aside>
      </section>

      <section className={styles.x1InfoGrid}>
        <article className={styles.x1SummaryCard}>
          <span>Configuracao atual</span>
          <dl>
            <div>
              <dt>Tema</dt>
              <dd>{selectedTheme.title}</dd>
            </div>
            <div>
              <dt>Dificuldade</dt>
              <dd>{selectedDifficulty.title}</dd>
            </div>
            <div>
              <dt>Entrada</dt>
              <dd>{selectedStake ? selectedStake.label : stakeDisplay}</dd>
            </div>
            <div>
              <dt>Vencedor</dt>
              <dd>{rewardDisplay}</dd>
            </div>
          </dl>
          <p>
            Valores prontos aceleram a entrada, mas o jogador tambem pode definir
            qualquer disputa a partir de R$ 2,00.
          </p>
        </article>

        <article className={styles.x1RulesCard}>
          <span>Como funciona</span>
          <ol>
            <li>Ambos recebem as mesmas perguntas.</li>
            <li>Acerto vale ponto; tempo desempata.</li>
            <li>Se alguem cair, a sala entra em analise.</li>
            <li>Resultado fica no historico da conta.</li>
          </ol>
        </article>

        <article className={styles.x1RoomsCard}>
          <span>Salas ao vivo</span>
          <div>
            {x1LiveRooms.map((room) => (
              <section key={room.room}>
                <strong>{room.room}</strong>
                <p>{room.players}</p>
                <b>{room.stake}</b>
                <small>{room.status}</small>
              </section>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

function getQuizQuestions(theme, difficulty) {
  const pool = quizQuestionBank.filter(
    (question) =>
      question.difficulty === difficulty &&
      (theme === "aleatorio" || question.theme === theme)
  );
  const limit = quizDifficulties[difficulty].questions;

  return pool.slice(0, limit);
}

function StandardQuiz() {
  const [step, setStep] = useState("setup");
  const [theme, setTheme] = useState("geral");
  const [difficulty, setDifficulty] = useState("normal");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quizDifficulties.normal.seconds);
  const [muted, setMuted] = useState(false);
  const [loadingPhrase, setLoadingPhrase] = useState("Entrando na partida...");
  const audioRef = useRef({ context: null, master: null, oscillators: [], loopId: null });
  const loadingTimerRef = useRef(null);
  const phraseTimerRef = useRef(null);
  const finalPhraseTimerRef = useRef(null);

  const config = quizDifficulties[difficulty];
  const questions = useMemo(() => getQuizQuestions(theme, difficulty), [theme, difficulty]);
  const currentQuestion = questions[questionIndex];
  const currentAnswer = currentQuestion
    ? answers.find((answer) => answer.questionId === currentQuestion.id)
    : null;
  const correctCount = answers.filter((answer) => answer.correct).length;
  const missedCount = answers.length - correctCount;
  const points = answers.reduce((total, answer) => {
    if (!answer.correct) return total;
    return total + config.points + answer.remaining * 4;
  }, 0);
  const accuracy = answers.length ? Math.round((correctCount / answers.length) * 100) : 0;
  const won = correctCount >= config.winNeeded;

  const stopGameAudio = () => {
    const audio = audioRef.current;
    if (audio.loopId) {
      window.clearInterval(audio.loopId);
    }

    audio.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Oscillators can already be stopped by the browser when the context closes.
      }
    });

    if (audio.context) {
      audio.context.close();
    }

    audioRef.current = { context: null, master: null, oscillators: [], loopId: null };
  };

  const playTone = (frequency, duration = 0.12, volume = 0.08) => {
    const audio = audioRef.current;
    if (!audio.context || !audio.master || muted) return;

    const now = audio.context.currentTime;
    const oscillator = audio.context.createOscillator();
    const gain = audio.context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(audio.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  };

  const startGameAudio = () => {
    if (typeof window === "undefined") return;
    const AudioContextClass =
      window.AudioContext ||
      (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return;

    if (audioRef.current.context) {
      audioRef.current.context.resume();
      return;
    }

    const context = new AudioContextClass();
    const master = context.createGain();
    master.gain.value = muted ? 0 : 0.045;
    master.connect(context.destination);

    const frequencies = [82.41, 123.47, 164.81];
    const oscillators = frequencies.map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 1 ? 0.18 : 0.12;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      return oscillator;
    });

    const loopId = window.setInterval(() => {
      const notes = [246.94, 277.18, 329.63, 369.99];
      playTone(notes[Math.floor(Math.random() * notes.length)], 0.16, 0.045);
    }, 1300);

    audioRef.current = { context, master, oscillators, loopId };
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio.master) {
      audio.master.gain.setTargetAtTime(muted ? 0 : 0.045, audio.context.currentTime, 0.08);
    }
  }, [muted]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }

    if (step !== "setup") {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    return undefined;
  }, [step]);

  useEffect(() => () => {
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
    }
    if (phraseTimerRef.current) {
      window.clearTimeout(phraseTimerRef.current);
    }
    if (finalPhraseTimerRef.current) {
      window.clearTimeout(finalPhraseTimerRef.current);
    }

    const audio = audioRef.current;
    if (audio.loopId) {
      window.clearInterval(audio.loopId);
    }
    audio.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // No-op.
      }
    });
    if (audio.context) {
      audio.context.close();
    }
  }, []);

  useEffect(() => {
    if (step !== "playing" || locked) return undefined;

    const timer = window.setTimeout(() => {
      if (timeLeft <= 1) {
        setTimeLeft(0);
        setAnswers((current) => {
          if (!currentQuestion || current.some((answer) => answer.questionId === currentQuestion.id)) {
            return current;
          }

          return [
            ...current,
            {
              questionId: currentQuestion.id,
              selected: null,
              correct: false,
              remaining: 0,
              timedOut: true,
            },
          ];
        });
        setLocked(true);
        return;
      }

      setTimeLeft((value) => value - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [currentQuestion, locked, step, timeLeft]);

  const startQuiz = () => {
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
    }
    if (phraseTimerRef.current) {
      window.clearTimeout(phraseTimerRef.current);
    }
    if (finalPhraseTimerRef.current) {
      window.clearTimeout(finalPhraseTimerRef.current);
    }

    startGameAudio();
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setLocked(false);
    setTimeLeft(config.seconds);
    setLoadingPhrase("Entrando na partida...");
    setStep("loading");

    phraseTimerRef.current = window.setTimeout(() => {
      setLoadingPhrase("Preparando desafio...");
    }, 850);

    finalPhraseTimerRef.current = window.setTimeout(() => {
      setLoadingPhrase("Calibrando desempenho...");
    }, 1900);

    loadingTimerRef.current = window.setTimeout(() => {
      setStep("playing");
      playTone(329.63, 0.22, 0.065);
    }, 3300);
  };

  const resetToSetup = () => {
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
    }
    if (phraseTimerRef.current) {
      window.clearTimeout(phraseTimerRef.current);
    }
    if (finalPhraseTimerRef.current) {
      window.clearTimeout(finalPhraseTimerRef.current);
    }
    stopGameAudio();
    setStep("setup");
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setLocked(false);
    setTimeLeft(config.seconds);
  };

  const chooseAnswer = (optionIndex) => {
    if (locked || !currentQuestion) return;

    const correct = optionIndex === currentQuestion.answer;
    playTone(correct ? 523.25 : 174.61, correct ? 0.18 : 0.24, correct ? 0.075 : 0.065);
    setSelectedOption(optionIndex);
    setLocked(true);
    setAnswers((current) => [
      ...current,
      {
        questionId: currentQuestion.id,
        selected: optionIndex,
        correct,
        remaining: timeLeft,
        timedOut: false,
      },
    ]);
  };

  const goNext = () => {
    if (questionIndex >= questions.length - 1) {
      setStep("result");
      return;
    }

    setQuestionIndex((index) => index + 1);
    setSelectedOption(null);
    setLocked(false);
    setTimeLeft(config.seconds);
    playTone(246.94, 0.12, 0.045);
  };

  const getOptionClassName = (optionIndex) => {
    if (!locked) return styles.answerButton;
    if (optionIndex === currentQuestion.answer) {
      return `${styles.answerButton} ${styles.answerCorrect}`;
    }
    if (selectedOption === optionIndex) {
      return `${styles.answerButton} ${styles.answerWrong}`;
    }
    return `${styles.answerButton} ${styles.answerMuted}`;
  };

  if (step === "setup") {
    return (
      <div className={styles.quizShell}>
          <section className={styles.quizSetupHero}>
            <div>
              <span>Quiz Padrao</span>
              <h1>Escolha o tema, defina a dificuldade e entre na rodada.</h1>
              <p>
                Essa e a base jogavel do Zynk: selecao de modo, perguntas com tempo,
                feedback imediato e resultado final de vitoria ou derrota.
              </p>
            </div>
            <aside>
              <strong>{config.questions} perguntas</strong>
              <span>{config.seconds}s por pergunta</span>
              <span>Vence com {config.winNeeded} acertos</span>
            </aside>
          </section>

          <section className={styles.quizSetupGrid}>
            <div className={styles.quizSetupPanel}>
              <div className={styles.panelHeader}>
                <div>
                  <span>Etapa 1</span>
                  <h2>Escolher tema</h2>
                </div>
              </div>
              <div className={styles.choiceGrid}>
                {quizThemes.map((item) => (
                  <button
                    className={`${styles.choiceCard} ${theme === item.id ? styles.choiceCardActive : ""}`}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    key={item.id}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </button>
                ))}
              </div>
            </div>

            <aside className={styles.quizSetupPanel}>
              <div className={styles.panelHeader}>
                <div>
                  <span>Etapa 2</span>
                  <h2>Dificuldade</h2>
                </div>
              </div>
              <div className={styles.difficultyStack}>
                {Object.entries(quizDifficulties).map(([key, item]) => (
                  <button
                    className={`${styles.difficultyButton} ${difficulty === key ? styles.difficultyButtonActive : ""}`}
                    type="button"
                    onClick={() => setDifficulty(key)}
                    key={key}
                  >
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                    <b>{item.seconds}s</b>
                  </button>
                ))}
              </div>

              <button className={styles.startQuizButton} type="button" onClick={startQuiz}>
                Jogar
                <Icon name="arrow" />
              </button>
            </aside>
          </section>
      </div>
    );
  }

  const gameContent = (
    <div className={styles.gameMode}>
      <div className={styles.gameBackdrop} aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <header className={styles.gameTopbar}>
        <div>
          <span>Zynk Game Mode</span>
          <strong>{quizThemes.find((item) => item.id === theme)?.title} / {config.title}</strong>
        </div>
        <button
          className={styles.volumeButton}
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? "Ativar audio" : "Mutar audio"}
          aria-pressed={muted}
        >
          <Icon name={muted ? "volumeOff" : "volume"} />
        </button>
      </header>

      {step === "loading" && (
        <section className={styles.gameLoading} aria-live="polite">
          <div className={styles.loadingCore}>
            <span className={styles.loadingRing}></span>
            <div>
              <b>{loadingPhrase}</b>
              <p>Sincronizando perguntas, tempo e desempenho.</p>
            </div>
          </div>
          <div className={styles.loadingTrack}>
            <span></span>
          </div>
        </section>
      )}

      {step === "playing" && currentQuestion && (
        <main className={styles.gameStage}>
          <section className={styles.gameQuestionPanel} key={currentQuestion.id}>
            <div className={styles.gameQuestionMeta}>
              <span>Pergunta {questionIndex + 1} / {questions.length}</span>
              <strong>{points} XP</strong>
            </div>

            <div className={styles.gameQuestionText}>
              <h1>{currentQuestion.question}</h1>
            </div>

            <div className={styles.gameTimerBlock}>
              <div className={styles.gameTimerRing} style={{ "--timer": `${(timeLeft / config.seconds) * 100}%` } as CSSProperties}>
                <strong>{timeLeft}</strong>
                <span>seg</span>
              </div>
            </div>

            <div
              className={styles.gameProgress}
              style={{ "--steps": questions.length } as CSSProperties}
              aria-label="Progresso da rodada"
            >
              {questions.map((question, index) => (
                <span
                  className={index < answers.length ? styles.gameProgressDone : ""}
                  key={question.id}
                ></span>
              ))}
            </div>

            <div className={styles.gameAnswerGrid}>
              {currentQuestion.options.map((option, optionIndex) => (
                <button
                  className={`${getOptionClassName(optionIndex)} ${styles.gameAnswerButton}`}
                  type="button"
                  onClick={() => chooseAnswer(optionIndex)}
                  disabled={locked}
                  key={option}
                >
                  <b>{String.fromCharCode(65 + optionIndex)}</b>
                  <span>{option}</span>
                </button>
              ))}
            </div>

            {locked && (
              <div className={styles.gameFeedback}>
                <div>
                  <strong>
                    {currentAnswer?.correct
                      ? "Resposta correta"
                      : currentAnswer?.timedOut
                        ? "Tempo esgotado"
                        : "Resposta errada"}
                  </strong>
                  <p>{currentQuestion.explanation}</p>
                </div>
                <button className={styles.gamePrimaryButton} type="button" onClick={goNext}>
                  {questionIndex >= questions.length - 1 ? "Finalizar partida" : "Continuar"}
                </button>
              </div>
            )}
          </section>

          <aside className={styles.gameHud}>
            <article>
              <span>Acertos</span>
              <strong>{correctCount}</strong>
            </article>
            <article>
              <span>Erros</span>
              <strong>{missedCount}</strong>
            </article>
            <article>
              <span>Meta</span>
              <strong>{config.winNeeded}</strong>
            </article>
          </aside>
        </main>
      )}

      {step === "result" && (
        <main className={`${styles.gameResultScreen} ${won ? styles.gameResultWin : styles.gameResultLose}`}>
          <section className={styles.gameResultHero}>
            <span>Partida finalizada</span>
            <h1>{won ? "Vitoria confirmada." : "Derrota registrada."}</h1>
            <p>
              {won
                ? "Voce atingiu a meta da rodada e saiu com performance competitiva."
                : "A rodada nao fechou a meta, mas seus dados ja mostram onde melhorar."}
            </p>
          </section>

          <dl className={styles.resultStats}>
            <div>
              <dt>Acertos</dt>
              <dd>{correctCount}/{questions.length}</dd>
            </div>
            <div>
              <dt>Precisao</dt>
              <dd>{accuracy}%</dd>
            </div>
            <div>
              <dt>XP ganho</dt>
              <dd>{won ? points : Math.round(points * 0.45)}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{won ? "Vitoria" : "Derrota"}</dd>
            </div>
          </dl>

          <div className={styles.resultActions}>
            <button className={styles.gamePrimaryButton} type="button" onClick={startQuiz}>
              Jogar novamente
            </button>
            <button className={styles.gameGhostButton} type="button" onClick={resetToSetup}>
              Sair do modo jogo
            </button>
          </div>

          <div className={styles.reviewList}>
            {questions.map((question, index) => {
              const answer = answers.find((item) => item.questionId === question.id);
              return (
                <article key={question.id}>
                  <b>{index + 1}</b>
                  <div>
                    <strong>{question.question}</strong>
                    <span>
                      {answer?.correct
                        ? "Correta"
                        : answer?.timedOut
                          ? "Tempo esgotado"
                          : `Resposta certa: ${question.options[question.answer]}`}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      )}
    </div>
  );

  return typeof document !== "undefined" ? createPortal(gameContent, document.body) : gameContent;
}

export default function CompetitionMode({ mode = "quiz" }) {
  if (mode === "x1") {
    return <X1Arena />;
  }

  if (mode === "quiz") {
    return <StandardQuiz />;
  }

  const content = modeContent[mode] || modeContent.quiz;

  return (
    <div className={styles.pageInner}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span>{content.eyebrow}</span>
            <h1>{content.title}</h1>
            <p>{content.description}</p>
            <div className={styles.actions}>
              <button type="button" className={styles.primaryAction}>
                {content.primary}
                <Icon name="arrow" />
              </button>
              <button type="button" className={styles.secondaryAction}>
                {content.secondary}
              </button>
            </div>
          </div>

          <aside className={styles.statusPanel}>
            <div>
              <span>Status</span>
              <strong>{content.status}</strong>
            </div>
            <dl>
              {[content.statOne, content.statTwo, content.statThree].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <section className={styles.modeGrid} aria-label="Recursos do modo">
          {content.cards.map(([title, text]) => (
            <article key={title}>
              <span>
                <Icon name="target" />
              </span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className={styles.workspace}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <span>Fluxo</span>
                <h2>Como esta tela vai funcionar</h2>
              </div>
              <Icon name="pulse" />
            </div>
            <div className={styles.timeline}>
              {content.timeline.map((item, index) => (
                <article key={item}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <span>{item}</span>
                  <p>
                    Etapa pronta para conectar regras, banco de perguntas e resultados quando o backend estiver definido.
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <span>Preview</span>
                <h2>Ranking ao vivo</h2>
              </div>
            </div>
            <div className={styles.rankList}>
              {leaderboardRows.map(([position, player, accuracy, points]) => (
                <article key={player}>
                  <b>{position}</b>
                  <div>
                    <strong>{player}</strong>
                    <span>{accuracy} acertos</span>
                  </div>
                  <em>{points}</em>
                </article>
              ))}
            </div>
            <div className={styles.readyBox}>
              <Icon name="check" />
              <span>Layout preparado para dados reais e estados de partida.</span>
            </div>
          </aside>
        </section>
    </div>
  );
}
