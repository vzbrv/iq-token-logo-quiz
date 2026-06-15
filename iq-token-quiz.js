const FALLBACK_TOKENS = [
  { name: "Bitcoin", symbol: "BTC", icon: "btc", wiki: "bitcoin", category: "Payments", hint: "The original proof-of-work cryptocurrency" },
  { name: "Ethereum", symbol: "ETH", icon: "eth", wiki: "ethereum", category: "Layer 1", hint: "Home of the EVM and smart contracts" },
  { name: "Solana", symbol: "SOL", icon: "sol", wiki: "solana", category: "Layer 1", hint: "A high-throughput layer 1 blockchain" },
  { name: "Dogecoin", symbol: "DOGE", icon: "doge", wiki: "dogecoin", category: "Meme", hint: "The internet's favorite dog-themed coin" },
  { name: "Chainlink", symbol: "LINK", icon: "link", wiki: "chainlink", category: "Infrastructure", hint: "A decentralized oracle network" },
  { name: "Uniswap", symbol: "UNI", icon: "uni", wiki: "uniswap", category: "DeFi", hint: "A leading decentralized exchange protocol" },
  { name: "Aave", symbol: "AAVE", icon: "aave", wiki: "aave", category: "DeFi", hint: "A decentralized lending protocol" },
  { name: "Polkadot", symbol: "DOT", icon: "dot", wiki: "polkadot", category: "Layer 1", hint: "A network designed to connect blockchains" },
  { name: "Avalanche", symbol: "AVAX", icon: "avax", wiki: "avalanche", category: "Layer 1", hint: "A layer 1 built around subnets" },
  { name: "Cosmos", symbol: "ATOM", icon: "atom", wiki: "cosmos", category: "Layer 1", hint: "The internet of blockchains" },
  { name: "Litecoin", symbol: "LTC", icon: "ltc", wiki: "litecoin", category: "Payments", hint: "One of the earliest Bitcoin-derived currencies" },
  { name: "Monero", symbol: "XMR", icon: "xmr", wiki: "monero", category: "Privacy", hint: "A privacy-focused cryptocurrency" },
  { name: "Maker", symbol: "MKR", icon: "mkr", wiki: "makerdao", category: "DeFi", hint: "Governance token behind the DAI ecosystem" },
  { name: "The Graph", symbol: "GRT", icon: "grt", wiki: "the-graph", category: "Infrastructure", hint: "An indexing protocol for blockchain data" },
  { name: "Basic Attention Token", symbol: "BAT", icon: "bat", wiki: "basic-attention-token", category: "Web3", hint: "A token for the digital advertising ecosystem" },
];
const TOKEN_POOL_SIZE = 500;
const FIFTY_COST = 50;
const GLIMPSE_COST = 150;
const WIKI_CLUE_COST = 100;
const TOKEN_DATA_URL = new URL("tokens.json", document.currentScript?.src || window.location.href).href;

const DIFFICULTIES = {
  easy: { label: "Easy", detail: "Full logo · 4 choices · 15 seconds", choices: 4, points: 100, seconds: 15 },
  medium: { label: "Medium", detail: "Partial logo · 5 choices · 12 seconds", choices: 5, points: 150, seconds: 12 },
  hard: { label: "Hard", detail: "Tiny logo fragment · 6 choices · 9 seconds", choices: 6, points: 250, seconds: 9 },
};

const TIMELINE_QUESTIONS = [
  {
    id: "bitcoin-whitepaper-vs-ethereum-launch",
    prompt: "Which happened first?",
    events: [
      { title: "Bitcoin whitepaper", dateLabel: "October 31, 2008", sortDate: "2008-10-31", wikiTitle: "Bitcoin", wikiUrl: "https://iq.wiki/wiki/bitcoin" },
      { title: "Ethereum launch", dateLabel: "July 30, 2015", sortDate: "2015-07-30", wikiTitle: "Ethereum", wikiUrl: "https://iq.wiki/wiki/ethereum" },
    ],
    explanation: "The Bitcoin whitepaper was published in 2008. Ethereum launched years later in 2015.",
  },
  {
    id: "bitcoin-genesis-vs-ethereum-launch",
    prompt: "Which happened first?",
    events: [
      { title: "Bitcoin genesis block", dateLabel: "January 3, 2009", sortDate: "2009-01-03", wikiTitle: "Bitcoin", wikiUrl: "https://iq.wiki/wiki/bitcoin" },
      { title: "Ethereum launch", dateLabel: "July 30, 2015", sortDate: "2015-07-30", wikiTitle: "Ethereum", wikiUrl: "https://iq.wiki/wiki/ethereum" },
    ],
    explanation: "Bitcoin's genesis block started the network in 2009, more than six years before Ethereum launched.",
  },
  {
    id: "ethereum-launch-vs-dao-hack",
    prompt: "Which happened first?",
    events: [
      { title: "Ethereum launch", dateLabel: "July 30, 2015", sortDate: "2015-07-30", wikiTitle: "Ethereum", wikiUrl: "https://iq.wiki/wiki/ethereum" },
      { title: "The DAO hack", dateLabel: "June 17, 2016", sortDate: "2016-06-17", wikiTitle: "The DAO", wikiUrl: "https://iq.wiki/wiki/the-dao" },
    ],
    explanation: "Ethereum launched in July 2015. The DAO hack happened nearly a year later.",
  },
  {
    id: "dao-hack-vs-ico-boom",
    prompt: "Which happened first?",
    events: [
      { title: "The DAO hack", dateLabel: "June 17, 2016", sortDate: "2016-06-17", wikiTitle: "The DAO", wikiUrl: "https://iq.wiki/wiki/the-dao" },
      { title: "ICO boom", dateLabel: "2017", sortDate: "2017-01-01" },
    ],
    explanation: "The DAO hack shook Ethereum in 2016. The major ICO boom followed in 2017.",
  },
  {
    id: "ico-boom-vs-defi-summer",
    prompt: "Which happened first?",
    events: [
      { title: "ICO boom", dateLabel: "2017", sortDate: "2017-01-01" },
      { title: "DeFi Summer", dateLabel: "2020", sortDate: "2020-06-01", wikiTitle: "Decentralized Finance", wikiUrl: "https://iq.wiki/wiki/decentralized-finance" },
    ],
    explanation: "The ICO boom peaked in 2017, while DeFi Summer arrived in 2020.",
  },
  {
    id: "defi-summer-vs-nft-mania",
    prompt: "Which happened first?",
    events: [
      { title: "DeFi Summer", dateLabel: "2020", sortDate: "2020-06-01", wikiTitle: "Decentralized Finance", wikiUrl: "https://iq.wiki/wiki/decentralized-finance" },
      { title: "NFT mania", dateLabel: "2021", sortDate: "2021-01-01", wikiTitle: "Non-Fungible Token", wikiUrl: "https://iq.wiki/wiki/non-fungible-token" },
    ],
    explanation: "DeFi Summer dominated 2020. The wider NFT mania followed in 2021.",
  },
  {
    id: "nft-mania-vs-terra-collapse",
    prompt: "Which happened first?",
    events: [
      { title: "NFT mania", dateLabel: "2021", sortDate: "2021-01-01", wikiTitle: "Non-Fungible Token", wikiUrl: "https://iq.wiki/wiki/non-fungible-token" },
      { title: "Terra collapse", dateLabel: "May 2022", sortDate: "2022-05-01", wikiTitle: "Terra", wikiUrl: "https://iq.wiki/wiki/terra" },
    ],
    explanation: "NFT mania took off in 2021. Terra's collapse came in May 2022.",
  },
  {
    id: "terra-vs-ftx-collapse",
    prompt: "Which happened first?",
    events: [
      { title: "Terra collapse", dateLabel: "May 2022", sortDate: "2022-05-01", wikiTitle: "Terra", wikiUrl: "https://iq.wiki/wiki/terra" },
      { title: "FTX collapse", dateLabel: "November 2022", sortDate: "2022-11-01", wikiTitle: "FTX", wikiUrl: "https://iq.wiki/wiki/ftx" },
    ],
    explanation: "Terra collapsed in May 2022. FTX followed in November of the same year.",
  },
  {
    id: "dogecoin-vs-shiba-inu",
    prompt: "Which happened first?",
    events: [
      { title: "Dogecoin launch", dateLabel: "December 6, 2013", sortDate: "2013-12-06", wikiTitle: "Dogecoin", wikiUrl: "https://iq.wiki/wiki/dogecoin" },
      { title: "Shiba Inu launch", dateLabel: "August 2020", sortDate: "2020-08-01", wikiTitle: "Shiba Inu", wikiUrl: "https://iq.wiki/wiki/shiba-inu" },
    ],
    explanation: "Dogecoin launched in 2013. Shiba Inu arrived almost seven years later.",
  },
  {
    id: "uniswap-vs-defi-summer",
    prompt: "Which happened first?",
    events: [
      { title: "Uniswap launch", dateLabel: "November 2018", sortDate: "2018-11-01", wikiTitle: "Uniswap", wikiUrl: "https://iq.wiki/wiki/uniswap" },
      { title: "DeFi Summer", dateLabel: "2020", sortDate: "2020-06-01", wikiTitle: "Decentralized Finance", wikiUrl: "https://iq.wiki/wiki/decentralized-finance" },
    ],
    explanation: "Uniswap launched in 2018 and became a central venue during DeFi Summer in 2020.",
  },
  {
    id: "base-vs-bitcoin-etf",
    prompt: "Which happened first?",
    events: [
      { title: "Base public launch", dateLabel: "August 9, 2023", sortDate: "2023-08-09", wikiTitle: "Base", wikiUrl: "https://iq.wiki/wiki/base" },
      { title: "Spot Bitcoin ETF approval", dateLabel: "January 10, 2024", sortDate: "2024-01-10", wikiTitle: "Bitcoin ETF", wikiUrl: "https://iq.wiki/wiki/bitcoin-etf" },
    ],
    explanation: "Base opened to the public in August 2023. US spot Bitcoin ETFs were approved in January 2024.",
  },
  {
    id: "ethereum-whitepaper-vs-launch",
    prompt: "Which happened first?",
    events: [
      { title: "Ethereum whitepaper", dateLabel: "2013", sortDate: "2013-01-01", wikiTitle: "Ethereum", wikiUrl: "https://iq.wiki/wiki/ethereum" },
      { title: "Ethereum launch", dateLabel: "July 30, 2015", sortDate: "2015-07-30", wikiTitle: "Ethereum", wikiUrl: "https://iq.wiki/wiki/ethereum" },
    ],
    explanation: "Ethereum's whitepaper was published in 2013, before the network launched in July 2015.",
  },
];

const CATEGORY_SYMBOLS = {
  "Layer 1": new Set(["ETH", "SOL", "BNB", "ADA", "AVAX", "DOT", "TRX", "TON", "SUI", "APT", "NEAR", "ATOM", "ALGO", "HBAR", "ICP", "SEI", "EGLD", "KAS"]),
  DeFi: new Set(["UNI", "AAVE", "MKR", "CRV", "LDO", "RUNE", "JUP", "PENDLE", "COMP", "SNX", "DYDX", "CAKE", "SUSHI", "1INCH", "ENA"]),
  Stablecoins: new Set(["USDT", "USDC", "DAI", "FDUSD", "USDE", "USDS", "FRAX", "PYUSD", "TUSD"]),
  Meme: new Set(["DOGE", "SHIB", "PEPE", "BONK", "WIF", "FLOKI", "BRETT", "MOG", "POPCAT", "BOME", "MEME"]),
  AI: new Set(["TAO", "FET", "RENDER", "RNDR", "WLD", "AKT", "AIOZ", "VIRTUAL", "AGIX", "OCEAN"]),
  Infrastructure: new Set(["LINK", "GRT", "FIL", "AR", "OP", "ARB", "STX", "IMX", "MNT", "TIA", "POL", "MATIC", "LRC"]),
  Payments: new Set(["BTC", "LTC", "BCH", "XRP", "XLM", "DASH"]),
  Privacy: new Set(["XMR", "ZEC", "ROSE", "SCRT"]),
};

function inferCategory(token) {
  if (token.category) return token.category;
  return Object.entries(CATEGORY_SYMBOLS).find(([, symbols]) => symbols.has(token.symbol?.toUpperCase()))?.[0] || "Other";
}

const styles = `
  :host {
    --iq-pink: #ff5caa;
    --iq-pink-dark: #ff1a88;
    --iq-pink-soft: #ffe5f1;
    --iq-ink: #0f172a;
    --iq-muted: #64748b;
    --iq-border: #e5e7eb;
    --iq-bg: #f3f4f6;
    display: block;
    max-width: 620px;
    color: var(--iq-ink);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  :host([playing]) { max-width: 1200px; }
  :host([results]) { max-width: 1080px; }

  * { box-sizing: border-box; }

  .quiz {
    position: relative;
    overflow: hidden;
    padding: 26px;
    border: 1px solid rgba(255,255,255,.75);
    border-radius: 28px;
    background: #fff;
    box-shadow: 0 26px 80px rgba(44, 25, 56, .16);
  }

  .quiz::before {
    position: absolute;
    z-index: 0;
    width: 210px;
    height: 210px;
    border-radius: 50%;
    background: var(--iq-pink);
    content: "";
    filter: blur(95px);
    opacity: .12;
    right: -110px;
    top: -100px;
  }

  .quiz > * { position: relative; z-index: 1; }
  .top, .result-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .top {
    min-width: 0;
    margin-bottom: 14px;
    flex-wrap: wrap;
    row-gap: 8px;
  }
  .top > * { min-width: 0; }
  .is-playing .top { margin-bottom: 8px; }

  .eyebrow {
    margin: 0;
    color: var(--iq-pink-dark);
    font-size: 11px;
    font-weight: 900;
    letter-spacing: .12em;
    text-transform: uppercase;
    overflow-wrap: anywhere;
  }

  .live {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 10px;
    border: 1px solid var(--iq-border);
    border-radius: 999px;
    color: var(--iq-muted);
    font-size: 11px;
    font-weight: 800;
    flex: 0 0 auto;
    max-width: 100%;
    white-space: nowrap;
  }
  .live::before { width: 7px; height: 7px; border-radius: 50%; background: #36c586; content: ""; box-shadow: 0 0 0 4px #daf7ea; }

  .commentary {
    margin: 0 0 14px;
    padding: 16px 18px;
    border: 1px solid rgba(255,92,170,.35);
    border-radius: 16px;
    background: linear-gradient(135deg, #fff 55%, var(--iq-pink-soft));
    box-shadow: 0 12px 28px rgba(15,23,42,.08);
    overflow-wrap: anywhere;
  }
  .commentary[hidden] { display: none; }
  .commentary strong { display: block; color: var(--iq-ink); font-size: 18px; line-height: 1.3; letter-spacing: -.02em; }
  .commentary.is-correct { border-color: #72ddb2; animation: commentaryCorrect .6s ease; }
  .commentary.is-wrong, .commentary.is-timeout { border-color: #ff8d99; animation: commentaryWrong .5s ease; }
  .commentary.is-streak { box-shadow: 0 0 0 3px rgba(255,92,170,.16), 0 14px 35px rgba(255,26,136,.18); }
  .commentary.is-impossible { background: linear-gradient(135deg, #211828, #4d203a); }
  .commentary.is-impossible strong { color: #fff; }

  .hud { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 18px 0 12px; }
  .hud-item { padding: 10px 12px; border: 1px solid var(--iq-border); border-radius: 13px; background: rgba(255,255,255,.84); }
  .hud-item strong, .hud-item span { display: block; }
  .hud-item strong { font-size: 17px; letter-spacing: -.03em; }
  .hud-item span { margin-top: 2px; color: var(--iq-muted); font-size: 9px; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; }

  .timer { display: flex; align-items: center; gap: 9px; margin-bottom: 13px; color: var(--iq-pink-dark); font-size: 11px; font-weight: 900; }
  .timer-track { height: 6px; flex: 1; overflow: hidden; border-radius: 99px; background: #eee9f1; }
  .timer-track span { display: block; height: 100%; background: var(--iq-pink); transition: width .1s linear; }
  .timer.danger { color: #b53131; }
  .timer.danger .timer-track span { background: #dc5b5b; }

  .logo-wrap {
    position: relative;
    display: grid;
    width: 100%;
    height: 226px;
    margin: 0 auto 20px;
    overflow: hidden;
    place-items: center;
    border-radius: 24px;
    background: radial-gradient(circle at center, #30253b 0 2px, transparent 3px), radial-gradient(circle at center, #241b2e 0 28%, #18121f 72%);
    background-size: 24px 24px, auto;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.09);
  }
  .logo-wrap::before, .logo-wrap::after {
    position: absolute;
    width: 180px;
    height: 180px;
    border: 1px solid rgba(255,92,168,.25);
    border-radius: 50%;
    content: "";
    animation: orbit 9s linear infinite;
  }
  .logo-wrap::after { width: 130px; height: 130px; border-style: dashed; animation-direction: reverse; animation-duration: 12s; }
  .logo-wrap.is-impossible { box-shadow: inset 0 0 0 1px rgba(255,92,170,.5), 0 0 30px rgba(255,26,136,.2); }
  .logo-window {
    z-index: 1;
    filter: drop-shadow(0 14px 22px rgba(0,0,0,.35));
  }
  .logo-reveal {
    position: absolute;
    z-index: 2;
    bottom: 16px;
    padding: 7px 11px;
    border: 1px solid rgba(255,255,255,.18);
    border-radius: 999px;
    background: rgba(21,17,30,.78);
    color: #fff;
    font-size: 10px;
    font-weight: 900;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity .25s ease, transform .25s ease;
  }
  .logo-wrap.answered .logo-reveal { opacity: 1; transform: translateY(0); }
  .score-pop {
    position: absolute;
    z-index: 3;
    color: #ff1a88;
    font-size: 30px;
    font-weight: 950;
    text-shadow: 0 5px 20px rgba(255,26,136,.35);
    animation: scorePop 1s ease both;
  }

  .logo-fallback {
    display: none;
    color: #0f172a;
    font-size: 48px;
    font-weight: 900;
  }

  h2 {
    margin: 0 0 5px;
    text-align: center;
    font-size: 30px;
    line-height: 1.05;
    letter-spacing: -.055em;
  }

  .sub {
    margin: 0 0 20px;
    color: var(--iq-muted);
    text-align: center;
    font-size: 14px;
    line-height: 1.5;
  }

  .choices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; }

  button {
    border: 0;
    font: inherit;
    cursor: pointer;
  }

  .choice {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 58px;
    padding: 11px 12px;
    border: 1px solid var(--iq-border);
    border-radius: 14px;
    background: #fff;
    color: var(--iq-ink);
    text-align: left;
    font-size: 13px;
    font-weight: 800;
    transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
  }

  .choice:hover:not(:disabled) {
    transform: translateY(-2px);
    border-color: var(--iq-pink);
    background: var(--iq-pink-soft);
    box-shadow: 0 8px 18px rgba(226,56,136,.12);
  }
  .key { display: grid; width: 28px; height: 28px; flex: 0 0 28px; place-items: center; border-radius: 8px; background: var(--iq-bg); color: var(--iq-muted); font-size: 11px; }
  .choice span:last-child { margin-left: auto; color: var(--iq-muted); font-size: 10px; }
  .choice.correct { border-color: #37b77b; background: #ecfbf4; color: #16724a; }
  .choice.wrong { border-color: #e97979; background: #fff1f1; color: #a53636; }
  .choice.removed { opacity: .12; pointer-events: none; }
  .choice:disabled { cursor: default; }

  .tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0 0 13px; }
  .tool { padding: 8px 12px; border: 1px solid var(--iq-border); border-radius: 999px; background: #fff; color: var(--iq-pink-dark); font-size: 11px; font-weight: 900; }
  .tool:disabled { opacity: .4; cursor: default; }
  .clue { margin-bottom: 13px; padding: 10px 12px; border-radius: 10px; background: var(--iq-pink-soft); color: var(--iq-pink-dark); font-size: 12px; font-weight: 800; }
  .clue[hidden] { display: none; }

  .feedback {
    min-height: 48px;
    margin-top: 14px;
    color: var(--iq-muted);
    font-size: 13px;
    line-height: 1.4;
  }

  .feedback strong { color: var(--iq-ink); }
  .feedback a { display: block; margin-top: 5px; color: var(--iq-pink-dark); font-weight: 800; text-decoration: none; }
  .combo { display: inline-block; margin-left: 5px; color: var(--iq-pink-dark); font-weight: 950; animation: comboPop .45s ease; }
  .knowledge { margin-top: 9px; padding: 11px 12px; border: 1px solid var(--iq-border); border-radius: 12px; background: var(--iq-bg); }
  .knowledge span { color: var(--iq-muted); font-size: 11px; font-weight: 800; }
  .knowledge a { margin-top: 3px; }

  .next, .restart, .start-button, .share {
    width: 100%;
    padding: 15px 16px;
    border-radius: 14px;
    background: linear-gradient(135deg, var(--iq-pink), var(--iq-pink-dark));
    color: #fff;
    font-weight: 900;
    transition: background .15s ease, transform .15s ease;
  }

  .next:hover, .restart:hover, .start-button:hover, .share:hover { transform: translateY(-2px); }
  .next[hidden] { display: none; }

  .result { padding: 18px 4px 4px; text-align: center; }
  .rank { display: inline-block; margin-bottom: 18px; padding: 8px 12px; border-radius: 999px; background: #211828; color: #fff; font-size: 11px; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; }
  .result .big { margin: 8px 0 2px; font-size: 64px; font-weight: 950; letter-spacing: -.075em; }
  .result h2 { font-size: 31px; }
  .result .sub { margin-bottom: 24px; }
  .result-hero { display: grid; grid-template-columns: 112px 1fr; gap: 18px; align-items: center; margin: 18px 0; text-align: left; }
  .accuracy-ring { display: grid; width: 112px; height: 112px; place-items: center; border-radius: 50%; background: conic-gradient(var(--iq-pink) calc(var(--accuracy) * 1%), var(--iq-pink-soft) 0); box-shadow: inset 0 0 0 12px #fff; }
  .accuracy-ring strong { font-size: 25px; }
  .result-copy .big { margin: 0; font-size: 48px; }
  .result-copy span { color: var(--iq-muted); font-size: 11px; font-weight: 900; text-transform: uppercase; }
  .run-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin: 13px 0 18px; }
  .run-dot { width: 9px; height: 9px; border-radius: 50%; background: #e97979; }
  .run-dot.correct { background: #37b77b; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin: 18px 0; }
  .stat { padding: 13px 4px; border-radius: 12px; background: var(--iq-bg); }
  .stat strong, .stat span { display: block; }
  .stat strong { color: var(--iq-pink-dark); font-size: 17px; }
  .stat span { margin-top: 3px; color: var(--iq-muted); font-size: 9px; font-weight: 900; text-transform: uppercase; }
  .review { margin: 16px 0; padding: 13px; border-radius: 12px; background: var(--iq-pink-soft); text-align: left; }
  .review-heading { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
  .review-heading strong { font-size: 13px; }
  .review-heading span { color: var(--iq-muted); font-size: 10px; font-weight: 800; }
  .review-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .review-card { display: grid; gap: 6px; padding: 11px; border: 1px solid var(--iq-border); border-radius: 10px; background: #fff; color: var(--iq-ink); text-decoration: none; }
  .review-card strong { font-size: 12px; }
  .review-card strong small, .review-card span { color: var(--iq-muted); font-size: 10px; line-height: 1.4; }
  .review-card em { color: var(--iq-pink-dark); font-size: 10px; font-style: normal; font-weight: 900; }
  .streak-callout { display: grid; gap: 3px; margin: 16px 0; padding: 15px; border-radius: 12px; background: #211828; color: #fff; text-align: left; }
  .streak-callout strong { font-size: 18px; }
  .streak-callout span { color: #f4b4d4; font-size: 12px; }
  .result-actions { align-items: stretch; }
  .result-actions button { flex: 1; }
  .share-label { margin: 18px 0 8px; color: var(--iq-muted); font-size: 10px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; }
  .share-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; margin-bottom: 10px; }
  .share-link {
    padding: 11px 6px;
    border: 1px solid var(--iq-border);
    border-radius: 12px;
    background: #fff;
    color: var(--iq-ink);
    font-size: 11px;
    font-weight: 900;
    text-align: center;
    text-decoration: none;
    transition: border-color .15s ease, color .15s ease, transform .15s ease;
  }
  .share-link:hover { border-color: var(--iq-pink); color: var(--iq-pink-dark); transform: translateY(-2px); }
  .start { padding-top: 2px; text-align: center; }
  .start h2 { max-width: 440px; margin: 16px auto 9px; font-size: 40px; }
  .start .sub { max-width: 450px; margin: 0 auto 22px; }
  .section-label { margin: 18px 0 8px; color: var(--iq-muted); text-align: left; font-size: 10px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; }
  .levels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .level, .round {
    display: grid;
    gap: 4px;
    padding: 12px;
    border: 1px solid var(--iq-border);
    border-radius: 13px;
    background: #fff;
    color: var(--iq-ink);
    text-align: left;
  }
  .level:hover, .round:hover, .level.selected, .round.selected { border-color: var(--iq-pink); background: var(--iq-pink-soft); }
  .level strong, .round strong { font-size: 13px; }
  .level span, .level small, .round span { color: var(--iq-muted); font-size: 10px; line-height: 1.35; }
  .rounds { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 18px; }
  .categories { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
  .category { padding: 8px 11px; border: 1px solid var(--iq-border); border-radius: 999px; background: #fff; color: var(--iq-muted); font-size: 11px; font-weight: 900; }
  .category:hover, .category.selected { border-color: var(--iq-pink); background: var(--iq-pink-soft); color: var(--iq-pink-dark); }
  .round { text-align: center; }
  .start-button { margin-top: 3px; }
  .logo-window {
    position: relative;
    display: grid;
    overflow: hidden;
    place-items: center;
    border: 1px solid rgba(255,255,255,.22);
    background: radial-gradient(circle at 38% 30%, #f1edf0, #aaa2a8 78%);
    box-shadow: inset 0 1px rgba(255,255,255,.45), 0 10px 28px rgba(0,0,0,.28);
  }
  .logo-window { width: var(--window-size); height: var(--window-size); border-radius: var(--window-radius); }
  .logo-window, .logo-window img { transition: width .28s ease, height .28s ease, border-radius .28s ease, transform .28s ease; }
  .logo-window img { position: absolute; max-width: none; filter: drop-shadow(0 1px 2px rgba(0,0,0,.55)) drop-shadow(0 0 1px rgba(255,255,255,.65)); transform: translate(var(--crop-x), var(--crop-y)); }
  .logo-window img { top: 0; left: 0; width: var(--logo-size); height: var(--logo-size); }
  .logo-window.glimpse, .logo-window.revealed { width: 104px; height: 104px; border-radius: 22px; }
  .logo-window.glimpse { animation: glimpsePulse 1.6s ease; }
  .logo-window.glimpse img, .logo-window.revealed img { width: 104px; height: 104px; transform: translate(0, 0); }
  .logo-window.revealed { animation: revealPulse .7s ease; }
  .secondary { margin-top: 8px; background: var(--iq-pink-soft); color: var(--iq-pink-dark); }
  .quit { width: 100%; margin-top: 9px; background: transparent; color: var(--iq-muted); font-size: 12px; font-weight: 800; }

  /* IQ.wiki media-kit treatment */
  :host {
    --iq-pink: #ff5caa;
    --iq-pink-dark: #ff1a88;
    --iq-pink-soft: #ffe5f1;
    --iq-ink: #0f172a;
    --iq-muted: #64748b;
    --iq-border: #e5e7eb;
    --iq-bg: #f3f4f6;
    max-width: 680px;
  }
  .quiz {
    padding: 28px;
    border: 1px solid rgba(15,23,42,.08);
    border-radius: 24px;
    background: rgba(255,255,255,.96);
    box-shadow: 0 30px 80px rgba(15,23,42,.13), inset 0 1px rgba(255,255,255,.9);
  }
  .quiz::before { background: var(--iq-pink); opacity: .13; }
  .eyebrow { color: var(--iq-pink-dark); }
  .live { border-radius: 999px; background: #fff; }
  .live::before { background: #22c55e; box-shadow: 0 0 0 4px #dcfce7; }
  .hud-item, .choice, .tool, .level, .round, .category, .share-link {
    border-color: var(--iq-border);
    background: #fff;
  }
  .hud-item { border-radius: 12px; background: var(--iq-bg); }
  .hud-item strong { color: var(--iq-ink); font-variant-numeric: tabular-nums; }
  .timer-track { height: 5px; background: #e5e7eb; }
  .logo-wrap {
    height: 250px;
    border: 1px solid #e5e7eb;
    border-radius: 18px;
    background: radial-gradient(circle at center, rgba(255,92,170,.13), transparent 34%), linear-gradient(rgba(15,23,42,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.035) 1px, transparent 1px), #f8fafc;
    background-size: auto, 22px 22px, 22px 22px, auto;
  }
  .logo-wrap::before, .logo-wrap::after { border-color: rgba(255,92,170,.38); }
  .logo-reveal { border: 0; border-radius: 999px; background: #0f172a; }
  h2 { font-size: 34px; }
  .choice { border-radius: 12px; color: var(--iq-ink); }
  .choice:hover:not(:disabled), .level:hover, .round:hover, .level.selected, .round.selected, .category:hover, .category.selected {
    border-color: var(--iq-pink);
    background: var(--iq-pink-soft);
    box-shadow: 0 0 0 1px rgba(255,92,170,.12), 0 12px 28px rgba(15,23,42,.08);
  }
  .key { border-radius: 7px; background: var(--iq-bg); }
  .choice.correct { border-color: #22c55e; background: #f0fdf4; color: #15803d; }
  .choice.wrong { border-color: #ef4444; background: #fef2f2; color: #b91c1c; }
  .tool { color: var(--iq-pink-dark); }
  .clue { border: 1px solid rgba(255,92,170,.3); border-radius: 10px; }
  .feedback { min-height: 0; }
  .answer-state {
    margin-top: 16px;
    padding: 18px;
    border: 1px solid var(--iq-border);
    border-left: 3px solid #ef4444;
    border-radius: 12px;
    background: #fff;
    text-align: left;
  }
  .answer-state.is-correct { border-left-color: #22c55e; }
  .answer-label { display: block; margin-bottom: 7px; color: #dc2626; font-size: 10px; font-weight: 950; letter-spacing: .14em; text-transform: uppercase; }
  .is-correct .answer-label { color: #16a34a; }
  .answer-state strong { display: block; color: var(--iq-ink); font-size: 22px; letter-spacing: -.035em; }
  .answer-state strong small { color: var(--iq-muted); font-size: 11px; letter-spacing: .04em; }
  .answer-state p { margin: 8px 0 14px; color: var(--iq-muted); font-size: 13px; line-height: 1.55; }
  .impossible-note { margin: 10px 0; padding: 9px 11px; border-radius: 8px; background: #211828; color: #fff; font-size: 11px; font-weight: 850; }
  .knowledge-actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid var(--iq-border); }
  .knowledge-actions a { margin: 0; padding: 8px 11px; border-radius: 999px; background: var(--iq-pink); color: #0f172a; font-size: 11px; }
  .knowledge-actions span { color: var(--iq-muted); font-size: 10px; font-weight: 800; }
  .featured-badge {
    position: absolute;
    z-index: 3;
    top: 14px;
    left: 14px;
    padding: 7px 9px;
    border: 1px solid rgba(255,92,170,.45);
    border-radius: 999px;
    background: #fff;
    color: var(--iq-pink-dark);
    font-size: 9px;
    font-weight: 950;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .featured-explanation { margin: 10px 0 0; color: var(--iq-pink-dark); font-size: 11px; font-weight: 850; }
  .impossible-badge { position: absolute; z-index: 3; top: 14px; right: 14px; padding: 7px 9px; border-radius: 999px; background: #211828; color: #fff; font-size: 9px; font-weight: 950; letter-spacing: .06em; text-transform: uppercase; }
  .knowledge-score {
    display: grid;
    gap: 3px;
    margin: 16px 0;
    padding: 16px;
    border: 1px solid rgba(255,92,170,.4);
    border-radius: 12px;
    background: var(--iq-pink-soft);
    text-align: left;
  }
  .knowledge-score span { color: var(--iq-pink-dark); font-size: 10px; font-weight: 950; letter-spacing: .1em; text-transform: uppercase; }
  .knowledge-score strong { color: var(--iq-ink); font-size: 28px; }
  .knowledge-score small { color: var(--iq-muted); }
  .collection { margin: 16px 0; text-align: left; }
  .collection-heading { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }
  .collection-heading span { color: var(--iq-muted); font-size: 10px; font-weight: 800; }
  .collection-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }
  .collection-card { display: flex; align-items: center; gap: 9px; padding: 9px; border: 1px solid var(--iq-border); border-radius: 10px; background: #fff; color: var(--iq-ink); text-decoration: none; }
  .collection-card img { width: 30px; height: 30px; object-fit: contain; border: 1px solid var(--iq-border); border-radius: 7px; background: #f8fafc; }
  .collection-card span, .collection-card strong, .collection-card small { display: block; min-width: 0; }
  .collection-card strong { overflow: hidden; font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
  .collection-card small { margin-top: 2px; color: var(--iq-muted); font-size: 9px; }
  .next, .restart, .start-button, .share { border-radius: 12px; background: var(--iq-pink); color: #0f172a; }
  .secondary { background: var(--iq-bg); color: var(--iq-ink); }
  .rank { border: 1px solid rgba(255,92,170,.35); border-radius: 999px; background: var(--iq-pink-soft); color: var(--iq-pink-dark); }
  .accuracy-ring { background: conic-gradient(var(--iq-pink) calc(var(--accuracy) * 1%), #e5e7eb 0); box-shadow: inset 0 0 0 12px #fff; }
  .stat, .review { border: 1px solid var(--iq-border); border-radius: 10px; background: var(--iq-bg); }
  .challenge-card {
    margin: 20px 0 12px;
    padding: 20px;
    border: 1px solid rgba(255,92,170,.45);
    border-radius: 14px;
    background: radial-gradient(circle at 90% 0, rgba(255,92,170,.18), transparent 42%), var(--iq-pink-soft);
    text-align: left;
  }
  .challenge-card strong { display: block; margin: 8px 0 4px; color: var(--iq-ink); font-size: 21px; line-height: 1.15; letter-spacing: -.035em; }
  .challenge-card p { margin: 0 0 15px; color: var(--iq-pink-dark); font-size: 14px; font-weight: 850; }
  .challenge-card .share-links { margin: 0; }
  .share-link { color: var(--iq-ink); }
  .start h2 { font-size: 44px; }
  .level, .round { border-radius: 7px; }
  .category { border-radius: 5px; }
  .quiz.is-playing { padding: clamp(16px, 2.4vw, 24px); }
  .is-playing .hud { margin: 10px 0; }
  .is-playing .timer { margin: 8px 0 10px; }
  .is-playing .logo-wrap {
    height: clamp(160px, 28vh, 225px);
    margin-bottom: 12px;
  }
  .is-playing h2 { font-size: clamp(24px, 4vw, 32px); }
  .is-playing .sub { margin-bottom: 10px; font-size: 12px; line-height: 1.35; }
  .is-playing .tools { gap: 6px; margin-bottom: 9px; }
  .is-playing .tool { padding: 7px 10px; }
  .is-playing .clue { margin-bottom: 9px; padding: 8px 10px; }
  .is-playing .choices { gap: 7px; }
  .is-playing .choice { min-height: 48px; padding: 8px 10px; }
  .is-playing .quit { margin-top: 6px; }
  .play-grid { display: grid; gap: 14px; }
  @media (min-width: 760px) {
    .is-playing .play-grid {
      grid-template-columns: minmax(320px, .9fr) minmax(0, 1.1fr);
      gap: 18px;
      align-items: start;
    }
    .is-playing .visual-panel { position: sticky; top: 12px; }
    .is-playing .logo-wrap { height: clamp(250px, 40vh, 340px); }
    .is-playing .answer-panel { min-width: 0; }
    .is-playing .feedback, .is-playing .answer-state { margin-top: 8px; }
    .is-playing .answer-state { padding: 14px; }
    .is-playing .answer-state p { margin: 6px 0 10px; }
  }
  @keyframes orbit { to { transform: rotate(360deg); } }
  @keyframes glimpsePulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,92,168,0); }
    35%, 70% { box-shadow: 0 0 0 12px rgba(255,92,168,.2), 0 0 34px rgba(255,92,168,.45); }
  }
  @keyframes revealPulse { 45% { transform: scale(1.12); filter: drop-shadow(0 0 30px rgba(255,92,168,.8)); } }
  @keyframes scorePop { 0% { opacity: 0; transform: translateY(15px) scale(.7); } 30% { opacity: 1; transform: translateY(-10px) scale(1.08); } 100% { opacity: 0; transform: translateY(-55px); } }
  @keyframes comboPop { 50% { transform: scale(1.12); } }
  @keyframes commentaryCorrect { 50% { transform: translateY(-3px) scale(1.01); } }
  @keyframes commentaryWrong { 20%, 60% { transform: translateX(-4px); } 40%, 80% { transform: translateX(4px); } }

  @media (min-width: 541px) and (max-height: 850px) {
    .is-playing .logo-wrap { height: clamp(145px, 24vh, 190px); }
    .is-playing .hud-item { padding: 7px 10px; }
    .is-playing .choice { min-height: 44px; }
  }
  @media (max-width: 540px) {
    .quiz { padding: 17px; border-radius: 20px; }
    .top { align-items: flex-start; margin-bottom: 10px; }
    .start h2 { font-size: 32px; }
    .levels { grid-template-columns: 1fr; }
    .rounds { grid-template-columns: repeat(2, 1fr); }
    .choices { grid-template-columns: 1fr; }
    .logo-wrap { height: 190px; border-radius: 18px; }
    .result-actions { flex-direction: column; }
    .share-links { grid-template-columns: repeat(2, 1fr); }
    .collection-grid { grid-template-columns: 1fr; }
    .review-grid { grid-template-columns: 1fr; }
    .knowledge-actions { align-items: flex-start; flex-direction: column; }
    .result-hero { grid-template-columns: 92px 1fr; gap: 12px; }
    .accuracy-ring { width: 92px; height: 92px; box-shadow: inset 0 0 0 10px #fff; }
    .commentary { padding: 10px 12px; }
    .quiz.is-playing { padding: 13px; }
    .is-playing .top { gap: 6px; }
    .is-playing .eyebrow { font-size: 9px; letter-spacing: .08em; }
    .is-playing .live { padding: 5px 7px; font-size: 9px; }
    .is-playing .hud { gap: 5px; margin: 7px 0; }
    .is-playing .hud-item { padding: 6px 7px; }
    .is-playing .timer { margin: 6px 0 8px; }
    .is-playing .logo-wrap { height: clamp(140px, 25vh, 175px); margin-bottom: 9px; }
    .is-playing h2 { font-size: 25px; }
    .is-playing .sub { display: none; }
    .is-playing .choices { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
    .is-playing .choice { min-height: 44px; gap: 6px; padding: 7px; font-size: 11px; line-height: 1.15; overflow-wrap: anywhere; }
    .is-playing .choice > span:last-child { display: none; }
    .is-playing .key { width: 24px; height: 24px; flex-basis: 24px; }
    .is-playing .tool { padding: 6px 8px; font-size: 10px; }
  }
  @media (max-width: 360px) {
    .is-playing .choices { grid-template-columns: 1fr; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

class IqTokenQuiz extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.maxLevels = Number(this.getAttribute("levels")) || 999;
    this.runLength = Math.min(10, this.maxLevels);
    this.question = 0;
    this.score = 0;
    this.streak = 0;
    this.correctAnswers = 0;
    this.deck = [];
    this.difficulty = "easy";
    this.bestStreak = 0;
    this.missed = [];
    this.responseTimes = [];
    this.answerHistory = [];
    this.category = "All";
    this.timer = null;
    this.answered = false;
    this.endedByTimeout = false;
    this.lifelines = { fifty: true, glimpse: true, wikiClue: true };
    this.tokens = FALLBACK_TOKENS.map((token, index) => ({
      ...token,
      rank: index + 1,
      category: inferCategory(token),
    }));
    this.dataSource = "preview";
    this.onStartScreen = false;
    this.discovered = [];
    this.featuredToken = null;
    this.featuredAwarded = false;
    this.impossibleIndex = -1;
    this.impossibleToken = null;
  }

  connectedCallback() {
    this.renderStart();
    this.loadTokens();
  }

  disconnectedCallback() {
    this.stopTimer();
  }

  shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
  }

  async loadTokens() {
    try {
      const response = await fetch(TOKEN_DATA_URL);
      if (!response.ok) throw new Error(`Token data returned ${response.status}`);
      const tokens = await response.json();
      if (tokens.length < TOKEN_POOL_SIZE) throw new Error("Too few ranked tokens found");
      this.tokens = tokens.slice(0, TOKEN_POOL_SIZE).map((token, index) => ({
        ...token,
        rank: index + 1,
        category: inferCategory(token),
      }));
      this.dataSource = "live";
      if (this.onStartScreen) this.renderStart();
    } catch {
      this.tokens = FALLBACK_TOKENS.map((token, index) => ({
        ...token,
        rank: index + 1,
        category: inferCategory(token),
      }));
      this.dataSource = "preview";
    }
  }

  imageUrl(token) {
    return token.image || `https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${token.icon}.svg`;
  }

  start() {
    this.stopTimer();
    this.question = 0;
    this.score = 0;
    this.streak = 0;
    this.correctAnswers = 0;
    this.bestStreak = 0;
    this.missed = [];
    this.responseTimes = [];
    this.answerHistory = [];
    this.endedByTimeout = false;
    this.discovered = [];
    this.featuredAwarded = false;
    this.lifelines = { fifty: true, glimpse: true, wikiClue: true };
    this.onStartScreen = false;
    this.featuredToken = this.getDailyFeatured();
    this.deck = this.buildDeck().filter((token) => token.wiki !== this.featuredToken.wiki);
    const featuredIndex = Math.min(this.deck.length, Math.max(0, Math.floor(Math.min(this.runLength, 10) / 2)));
    this.deck.splice(featuredIndex, 0, this.featuredToken);
    this.impossibleIndex = this.runLength >= 10 ? 9 : -1;
    this.impossibleToken = this.impossibleIndex >= 0 ? this.getImpossibleToken() : null;
    if (this.impossibleToken) {
      this.deck = this.deck.filter((token) => token.wiki !== this.impossibleToken.wiki);
      this.deck.splice(this.impossibleIndex, 0, this.impossibleToken);
    }
    this.renderQuestion();
  }

  getCategories() {
    const counts = this.tokens.reduce((result, token) => {
      result[token.category] = (result[token.category] || 0) + 1;
      return result;
    }, {});
    return ["All", ...Object.entries(counts).filter(([, count]) => count >= 5).sort((a, b) => b[1] - a[1]).map(([name]) => name)];
  }

  getTokenPool() {
    const filtered = this.category === "All" ? this.tokens : this.tokens.filter((token) => token.category === this.category);
    return filtered.length >= DIFFICULTIES[this.difficulty].choices ? filtered : this.tokens;
  }

  buildDeck() {
    const pool = [...this.getTokenPool()].sort((a, b) => (a.rank || 999) - (b.rank || 999));
    const cuts = [0.1, 0.3, 0.6, 1].map((ratio) => Math.ceil(pool.length * ratio));
    return cuts.flatMap((end, index) =>
      this.shuffle(pool.slice(index ? cuts[index - 1] : 0, end))
    );
  }

  getDailyFeatured() {
    const day = new Date().toISOString().slice(0, 10);
    const hash = [...day].reduce((total, character) => ((total * 31) + character.charCodeAt(0)) >>> 0, 0);
    const pool = this.getTokenPool();
    return pool[hash % pool.length];
  }

  getImpossibleToken() {
    const pool = [...this.getTokenPool()].sort((a, b) => (b.rank || 0) - (a.rank || 0));
    const deepCuts = pool.slice(0, Math.max(10, Math.ceil(pool.length * .2)));
    return this.shuffle(deepCuts.filter((token) => token.wiki !== this.featuredToken?.wiki))[0];
  }

  isImpossibleQuestion() {
    return this.question === this.impossibleIndex;
  }

  isFeaturedBonusAvailable(token) {
    return Boolean(this.featuredToken && token.wiki === this.featuredToken.wiki && !this.featuredAwarded);
  }

  renderStart() {
    this.stopTimer();
    this.onStartScreen = true;
    this.removeAttribute("playing");
    this.removeAttribute("results");
    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <section class="quiz" aria-label="Choose token logo quiz difficulty">
        <div class="start">
          <div class="top"><p class="eyebrow">IQ.wiki Token Logo Quiz</p><span class="live">${this.dataSource === "live" ? "Live" : "Preview"} · ${this.tokens.length} projects</span></div>
          <div class="commentary ${this.difficulty}">
            <strong>${this.getStartCommentary()}</strong>
          </div>
          <h2>How many crypto logos can you recognize?</h2>
          <p class="section-label">Pick difficulty</p>
          <div class="levels">
            ${Object.entries(DIFFICULTIES).map(([key, level]) => `
              <button class="level ${this.difficulty === key ? "selected" : ""}" data-level="${key}">
                <strong>${level.label}</strong>
                <span>${level.detail}</span>
                <small>Up to ${level.points}+ pts</small>
              </button>
            `).join("")}
          </div>
          <p class="section-label">Pick a category</p>
          <div class="categories">
            ${this.getCategories().map((category) => `<button class="category ${this.category === category ? "selected" : ""}" data-category="${category}">${category}</button>`).join("")}
          </div>
          <p class="section-label">Pick your run</p>
          <div class="rounds">
            ${[
              [5, "Quick 5", "Warm-up"],
              [10, "Sprint 10", "Classic"],
              [25, "Gauntlet", "Serious"],
              [this.maxLevels, "Endless", `Up to ${this.maxLevels}`],
            ].map(([value, label, detail]) => `<button class="round ${this.runLength === value ? "selected" : ""}" data-rounds="${value}"><strong>${label}</strong><span>${detail}</span></button>`).join("")}
          </div>
          <button class="start-button" data-start>Start the quiz →</button>
        </div>
      </section>`;
    this.shadowRoot.querySelectorAll(".level").forEach((button) => {
      button.addEventListener("click", () => {
        this.difficulty = button.dataset.level;
        this.renderStart();
      });
    });
    this.shadowRoot.querySelectorAll(".round").forEach((button) => {
      button.addEventListener("click", () => {
        this.runLength = Number(button.dataset.rounds);
        this.renderStart();
      });
    });
    this.shadowRoot.querySelectorAll(".category").forEach((button) => {
      button.addEventListener("click", () => {
        this.category = button.dataset.category;
        this.renderStart();
      });
    });
    this.shadowRoot.querySelector("[data-start]").addEventListener("click", () => this.start());
  }

  getChoices(answer) {
    const pool = this.getTokenPool();
    const nearby = pool.filter((token) => token.symbol !== answer.symbol && Math.abs((token.rank || 0) - (answer.rank || 0)) <= 100);
    const candidates = nearby.length >= DIFFICULTIES[this.difficulty].choices - 1 ? nearby : pool.filter((token) => token.symbol !== answer.symbol);
    const others = this.shuffle(candidates)
      .slice(0, DIFFICULTIES[this.difficulty].choices - 1);
    return this.shuffle([answer, ...others]);
  }

  getAnswer() {
    if (this.question > 0 && this.question % this.deck.length === 0) this.deck = this.buildDeck();
    return this.deck[this.question % this.deck.length];
  }

  getSeconds() {
    return Math.max(4, DIFFICULTIES[this.difficulty].seconds - Math.floor(this.question / 10));
  }

  getProgression() {
    const stage = Math.floor(this.question / 10);
    const labels = ["Popular picks", "Recognizable", "Deep cuts", "Expert territory"];
    const baseWindow = { easy: 104, medium: 66, hard: 40 }[this.difficulty];
    const shrink = Math.min(stage, 8) * { easy: 4, medium: 3, hard: 2 }[this.difficulty];
    const windowSize = Math.max({ easy: 68, medium: 42, hard: 26 }[this.difficulty], baseWindow - shrink);
    const logoSize = Math.max(104, windowSize + { easy: 0, medium: 44, hard: 82 }[this.difficulty] + Math.min(stage, 8) * 3);
    return { label: labels[Math.min(3, Math.floor(stage / 2))], windowSize, logoSize };
  }

  renderQuestion() {
    const answer = this.getAnswer();
    const impossible = this.isImpossibleQuestion();
    const seconds = this.getSeconds();
    const stageLevel = (this.question % 10) + 1;
    const choices = this.getChoices(answer);
    const progression = this.getProgression();
    const cropMax = Math.max(0, progression.logoSize - progression.windowSize);
    const cropX = -Math.floor(Math.random() * cropMax);
    const cropY = -Math.floor(Math.random() * cropMax);
    this.answered = false;
    this.removeAttribute("results");
    this.setAttribute("playing", "");

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <section class="quiz is-playing" aria-label="Token logo quiz" tabindex="0">
        <div class="top"><p class="eyebrow">${impossible ? "Impossible logo · " : ""}${DIFFICULTIES[this.difficulty].label} · ${progression.label}</p><span class="live">Level ${this.question + 1} / ${this.runLength}</span></div>
        <div class="timer"><strong data-time>${seconds}s</strong><div class="timer-track"><span data-timebar style="width:100%"></span></div></div>
        <div class="hud">
          <div class="hud-item"><strong class="score">${this.score}</strong><span>Score</span></div>
          <div class="hud-item"><strong data-streak>${this.streak}×</strong><span>Streak</span></div>
          <div class="hud-item"><strong>${stageLevel}/10</strong><span>Stage</span></div>
        </div>
        <div class="play-grid">
          <div class="visual-panel">
            <div class="logo-wrap ${impossible ? "is-impossible" : ""}">
              ${this.isFeaturedBonusAvailable(answer) ? `<span class="featured-badge">Daily Featured Wiki · 2× points</span>` : ""}
              ${impossible ? `<span class="impossible-badge">Only real trench warriors get this one</span>` : ""}
              <div class="logo-window ${this.difficulty}" style="--window-size:${progression.windowSize}px;--logo-size:${progression.logoSize}px;--window-radius:${Math.max(8, Math.round(progression.windowSize * .2))}px">
                <img src="${this.imageUrl(answer)}" alt="Mystery token logo" style="--crop-x:${cropX}px;--crop-y:${cropY}px">
                <span class="logo-fallback">?</span>
              </div>
              <span class="logo-reveal">${answer.name} · ${answer.category}</span>
            </div>
            <h2>Which token is this?</h2>
            <p class="sub">Use keys 1–${choices.length}, or trust your cursor.</p>
          </div>
          <div class="answer-panel">
            <div class="tools">
              <button class="tool" data-fifty ${!this.lifelines.fifty || this.score < FIFTY_COST ? `disabled title="${this.lifelines.fifty ? `Earn ${FIFTY_COST} points to unlock` : "Already used this level"}"` : ""}>50:50 (-${FIFTY_COST})</button>
              ${this.difficulty === "easy" ? "" : `<button class="tool" data-glimpse ${!this.lifelines.glimpse || this.score < GLIMPSE_COST ? `disabled title="${this.lifelines.glimpse ? `Earn ${GLIMPSE_COST} points to unlock` : "Already used this level"}"` : ""}>Logo glimpse (-${GLIMPSE_COST})</button>`}
              <button class="tool" data-wiki-clue ${!this.lifelines.wikiClue || this.score < WIKI_CLUE_COST ? `disabled title="${this.lifelines.wikiClue ? `Earn ${WIKI_CLUE_COST} points to unlock` : "Already used this level"}"` : ""}>Wiki clue (-${WIKI_CLUE_COST})</button>
            </div>
            <div class="clue" data-cluebox hidden></div>
            <div class="choices">
              ${choices.map((token, index) => `<button class="choice" data-symbol="${token.symbol}"><span class="key">${index + 1}</span>${token.name}<span>${token.symbol}</span></button>`).join("")}
            </div>
            <div class="feedback" aria-live="polite"></div>
            <button class="next" hidden>${this.question + 1 === this.runLength ? "See my result" : "Next logo →"}</button>
            <button class="quit">End run and see results</button>
          </div>
        </div>
      </section>
    `;

    const image = this.shadowRoot.querySelector("img");
    image.addEventListener("error", () => {
      image.style.display = "none";
      this.shadowRoot.querySelector(".logo-fallback").style.display = "block";
    });

    this.shadowRoot.querySelectorAll(".choice").forEach((button) => {
      button.addEventListener("click", () => this.answer(button, answer));
    });
    this.shadowRoot.querySelector("[data-fifty]").addEventListener("click", () => this.useFifty(answer));
    this.shadowRoot.querySelector("[data-glimpse]")?.addEventListener("click", () => this.useGlimpse());
    this.shadowRoot.querySelector("[data-wiki-clue]").addEventListener("click", () => this.useWikiClue(answer));
    this.shadowRoot.querySelector(".next").addEventListener("click", () => this.next());
    this.shadowRoot.querySelector(".quit").addEventListener("click", () => this.renderResult());
    const quiz = this.shadowRoot.querySelector(".quiz");
    quiz.addEventListener("keydown", (event) => {
      const choice = this.shadowRoot.querySelectorAll(".choice")[Number(event.key) - 1];
      if (choice && !choice.disabled && !choice.classList.contains("removed")) choice.click();
    });
    quiz.focus();
    this.startTimer(answer, seconds);
  }

  startTimer(answer, seconds) {
    this.stopTimer();
    this.questionStartedAt = Date.now();
    this.deadline = Date.now() + seconds * 1000;
    const update = () => {
      const remaining = Math.max(0, this.deadline - Date.now());
      this.timeLeft = Math.ceil(remaining / 1000);
      const timer = this.shadowRoot.querySelector(".timer");
      const label = this.shadowRoot.querySelector("[data-time]");
      const bar = this.shadowRoot.querySelector("[data-timebar]");
      if (!timer || !label || !bar) return;
      label.textContent = `${this.timeLeft}s`;
      bar.style.width = `${(remaining / (seconds * 1000)) * 100}%`;
      timer.classList.toggle("danger", this.timeLeft <= 3);
      if (remaining <= 0) this.answer(null, answer, true);
    };
    update();
    this.timer = setInterval(update, 100);
  }

  stopTimer() {
    clearInterval(this.timer);
    this.timer = null;
  }

  useFifty(answer) {
    if (!this.lifelines.fifty || this.answered || this.score < FIFTY_COST) return;
    this.lifelines.fifty = false;
    this.score -= FIFTY_COST;
    this.shadowRoot.querySelector(".score").textContent = this.score;
    const wrong = this.shuffle([...this.shadowRoot.querySelectorAll(".choice")]
      .filter((button) => button.dataset.symbol !== answer.symbol));
    wrong.slice(0, Math.max(0, wrong.length - 1)).forEach((button) => button.classList.add("removed"));
    this.shadowRoot.querySelector("[data-fifty]").disabled = true;
  }

  isGenericDescription(description) {
    return !description || /crypto project documented by the IQ\.wiki community|world's largest blockchain/i.test(description);
  }

  getWikiClue(token) {
    let clue = token.description || token.hint || "";
    if (this.isGenericDescription(clue)) {
      const upperRank = Math.max(50, Math.ceil(token.rank / 50) * 50);
      return `This IQ.wiki project is categorized as ${token.category} and sits within the top ${upperRank} ranked projects.`;
    }
    [token.name, token.symbol]
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .forEach((value) => {
        const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        clue = clue.replace(new RegExp(escaped, "gi"), value === token.symbol ? "its token" : "This project");
      });
    const sentence = clue.match(/^.*?[.!?](?:\s|$)/)?.[0] || clue;
    return sentence.length > 190 ? `${sentence.slice(0, 187).trim()}...` : sentence.trim();
  }

  getComboLabel() {
    if (this.streak >= 10) return "Terminally on-chain";
    if (this.streak >= 5) return "DeFi survivor";
    if (this.streak >= 3) return "On-chain";
    if (this.streak >= 2) return "Locked in";
    return "";
  }

  getStartCommentary() {
    return {
      easy: "Full logos. Generous timer. Your dignity is mostly protected.",
      medium: "Partial logos. Less time. Confidence may become evidence.",
      hard: "Tiny fragments. Six choices. A very public test of private screen time.",
    }[this.difficulty];
  }

  setCommentaryReaction(message, state) {
    let commentary = this.shadowRoot.querySelector("[data-commentary-box]");
    if (!commentary) {
      commentary = document.createElement("div");
      commentary.className = `commentary ${this.difficulty} ${this.isImpossibleQuestion() ? "is-impossible" : ""}`;
      commentary.dataset.commentaryBox = "";
      commentary.setAttribute("aria-live", "polite");
      commentary.innerHTML = "<strong data-commentary></strong>";
      this.shadowRoot.querySelector(".timer")?.after(commentary);
    }
    const line = commentary.querySelector("[data-commentary]");
    if (!line) return;
    line.textContent = message;
    commentary.classList.remove("is-correct", "is-wrong", "is-timeout", "is-streak");
    void commentary.offsetWidth;
    commentary.classList.add(`is-${state}`);
    if (state === "correct" && this.streak >= 2) commentary.classList.add("is-streak");
  }

  useGlimpse() {
    if (!this.lifelines.glimpse || this.answered || this.score < GLIMPSE_COST) return;
    this.lifelines.glimpse = false;
    this.score -= GLIMPSE_COST;
    this.shadowRoot.querySelector(".score").textContent = this.score;
    this.shadowRoot.querySelector("[data-glimpse]").disabled = true;
    const clue = this.shadowRoot.querySelector("[data-cluebox]");
    clue.textContent = "Full logo revealed briefly";
    clue.hidden = false;
    const logo = this.shadowRoot.querySelector(".logo-window");
    logo.classList.remove("glimpse");
    void logo.offsetWidth;
    logo.classList.add("glimpse");
    setTimeout(() => logo?.isConnected && logo.classList.remove("glimpse"), 1600);
  }

  useWikiClue(answer) {
    if (!this.lifelines.wikiClue || this.answered || this.score < WIKI_CLUE_COST) return;
    this.lifelines.wikiClue = false;
    this.score -= WIKI_CLUE_COST;
    this.shadowRoot.querySelector(".score").textContent = this.score;
    this.shadowRoot.querySelector("[data-wiki-clue]").disabled = true;
    const clue = this.shadowRoot.querySelector("[data-cluebox]");
    clue.textContent = `From its IQ.wiki · ${this.getWikiClue(answer)}`;
    clue.hidden = false;
  }

  pickComment(lines, offset = 0) {
    return lines[(this.question + this.correctAnswers + offset) % lines.length];
  }

  getWrongComment(selectedToken, timedOut, impossible) {
    if (timedOut) {
      return this.pickComment({
        easy: ["Time expired. The full logo waited patiently.", "No answer. A peaceful refusal to participate."],
        medium: ["Time expired. Uncertainty achieved consensus.", "No answer. The useful details died waiting."],
        hard: ["Time expired. The pixels remain undefeated.", "No answer. Silence was technically an option."],
      }[this.difficulty]);
    }
    if (impossible) return "Only real trench warriors get this one. Today, the trench won.";
    const name = selectedToken?.name;
    if (!name) return "Close, but no.";
    return this.pickComment({
      easy: [`${name} was a reasonable guess. Reasonable was not enough.`, "Wrong, but with excellent beginner confidence."],
      medium: [`${name}? Plausible. Incorrect. Beautifully ordinary.`, "A confident click in the general direction of wrong."],
      hard: [`${name}? Bold. Incorrect. Efficiently humiliating.`, "Hard mode located the exact edge of your knowledge."],
    }[this.difficulty]);
  }

  getCorrectComment(impossible) {
    if (impossible) return "Only real trench warriors get this one. You got it.";
    if (this.streak >= 10) return "Terminally on-chain behavior confirmed.";
    if (this.streak >= 5) return "DeFi survivor status secured. Keep cooking.";
    if (this.streak === 4) return "One more and you unlock DeFi survivor status.";
    return this.pickComment({
      easy: ["Correct. A calm and dignified beginning.", "Correct. The training wheels remain decorative.", "Easy work. Suspiciously easy."],
      medium: ["Correct. Pattern recognition remains employable.", "Correct. Your screen time has produced one measurable benefit.", "Correct. Confidence briefly matched reality."],
      hard: ["Correct. An unreasonable use of memory, finally rewarded.", "Correct. This knowledge has no obvious civilian use.", "Correct. The fragment never stood a chance."],
    }[this.difficulty]);
  }

  answer(selected, answer, timedOut = false) {
    if (this.answered) return;
    this.answered = true;
    this.stopTimer();
    const buttons = [...this.shadowRoot.querySelectorAll(".choice")];
    const correct = !timedOut && selected?.dataset.symbol === answer.symbol;
    const impossible = this.isImpossibleQuestion();
    const selectedToken = selected ? this.tokens.find((token) => token.symbol === selected.dataset.symbol) : null;
    const elapsed = Math.min(this.getSeconds(), (Date.now() - this.questionStartedAt) / 1000);
    this.responseTimes.push(elapsed);
    this.answerHistory.push(correct);

    buttons.forEach((button) => {
      button.disabled = true;
      if (button.dataset.symbol === answer.symbol) button.classList.add("correct");
    });
    this.shadowRoot.querySelectorAll(".tool").forEach((button) => { button.disabled = true; });
    const featured = correct && this.isFeaturedBonusAvailable(answer);

    if (correct) {
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.correctAnswers += 1;
      const baseAward = DIFFICULTIES[this.difficulty].points + Math.max(0, this.streak - 1) * 25 + this.timeLeft * 10 + (impossible ? 100 : 0);
      const awarded = featured ? baseAward * 2 : baseAward;
      if (featured) this.featuredAwarded = true;
      this.score += awarded;
      this.rememberLearnedProject(answer);
      const pop = document.createElement("span");
      pop.className = "score-pop";
      pop.textContent = `+${awarded}`;
      this.shadowRoot.querySelector(".logo-wrap").append(pop);
    } else {
      this.streak = 0;
      this.missed.push(answer);
      if (selected) selected.classList.add("wrong");
    }

    this.shadowRoot.querySelector(".score").textContent = this.score;
    this.shadowRoot.querySelector("[data-streak]").textContent = `${this.streak}×`;
    this.shadowRoot.querySelector(".logo-wrap").classList.add("answered");
    this.shadowRoot.querySelector(".logo-window").classList.add("revealed");
    const combo = this.getComboLabel();
    const answerLabel = correct ? `Correct${this.streak > 1 ? ` · ${this.streak} answer streak` : ""}` : timedOut ? "Time is up" : "Not quite";
    const description = this.getEducationalDescription(answer);
    const personality = correct ? this.getCorrectComment(impossible) : this.getWrongComment(selectedToken, timedOut, impossible);
    this.setCommentaryReaction(personality, timedOut ? "timeout" : correct ? "correct" : "wrong");
    this.shadowRoot.querySelector(".feedback").innerHTML = `
      <div class="answer-state ${correct ? "is-correct" : "is-wrong"}">
        <span class="answer-label">${answerLabel}${combo ? ` · ${combo}` : ""}${featured ? " · Daily Featured Wiki 2×" : ""}</span>
        <strong>${answer.name} <small>${answer.symbol}</small></strong>
        <p>${description}</p>
        ${impossible ? `<div class="impossible-note">${correct ? "Impossible logo cleared · +100 bonus." : "Only real trench warriors get this one."}</div>` : ""}
        ${featured ? `<div class="featured-explanation">Today's featured wiki awarded double points.</div>` : ""}
        <div class="knowledge-actions">
          <a href="https://iq.wiki/wiki/${answer.wiki}" target="_blank" rel="noopener noreferrer">Read on IQ.wiki ↗</a>
          <span>${answer.category} · Ranked #${answer.rank}</span>
        </div>
      </div>`;
    this.shadowRoot.querySelector(".next").hidden = timedOut;

    this.dispatchEvent(new CustomEvent("token-quiz-answer", {
      bubbles: true,
      detail: { correct, token: answer.symbol, difficulty: this.difficulty, score: this.score },
    }));
    if (timedOut) {
      this.endedByTimeout = true;
      this.renderResult();
    }
  }

  next() {
    this.stopTimer();
    this.question += 1;
    if (this.question < this.runLength) {
      this.lifelines = { fifty: true, glimpse: true, wikiClue: true };
      this.renderQuestion();
    } else {
      this.renderResult();
    }
  }

  getResultIdentity(percentage) {
    if (percentage >= 90) return { name: "Terminally on-chain", line: "You recognize logos before reading names. Seek help." };
    if (percentage >= 60) return { name: "DeFi survivor", line: "You probably remember gas fees as trauma." };
    if (percentage >= 30) return { name: "Portfolio checker", line: "You’ve opened CoinGecko during market panic." };
    return { name: "Coinbase tourist", line: "You know Bitcoin, ETH, and vibes." };
  }

  getStreakMessage() {
    if (this.bestStreak >= 10) return "A 10-logo streak. Terminally on-chain behavior.";
    if (this.bestStreak >= 5) return `${this.bestStreak}-logo streak. DeFi survivor status secured.`;
    if (this.bestStreak === 4) return "You were one answer away from DeFi survivor status.";
    if (this.bestStreak >= 2) return `${this.bestStreak}-logo streak. Replay and push it further.`;
    return "One clean streak changes the whole run.";
  }

  getUniqueMissed() {
    return this.missed.filter((token, index, items) => items.findIndex((item) => (item.wiki || item.symbol) === (token.wiki || token.symbol)) === index);
  }

  renderResult() {
    this.stopTimer();
    this.onStartScreen = false;
    this.removeAttribute("playing");
    this.setAttribute("results", "");
    const levelsPlayed = this.responseTimes.length;
    const maxBaseScore = levelsPlayed * DIFFICULTIES[this.difficulty].points;
    const percentage = levelsPlayed ? Math.round((this.correctAnswers / levelsPlayed) * 100) : 0;
    const average = levelsPlayed ? (this.responseTimes.reduce((sum, time) => sum + time, 0) / levelsPlayed).toFixed(1) : "0.0";
    const discoveredProjects = this.discovered.length;
    const discoveredCategories = new Set(this.discovered.map((token) => token.category)).size;
    const knowledgeScore = discoveredProjects * 100 + discoveredCategories * 50;
    const learnedProjects = this.getLearnedProjects();
    const identity = this.getResultIdentity(percentage);
    const missedProjects = this.getUniqueMissed();
    const storageKey = `iq-token-quiz-best-${this.difficulty}`;
    const previousBest = Number(localStorage.getItem(storageKey) || 0);
    const best = Math.max(previousBest, this.score);
    localStorage.setItem(storageKey, best);
    const rank = identity.name;
    const title = this.endedByTimeout ? `Time's up. ${identity.line}` : identity.line;
    const shareText = this.getShareText(percentage);
    const shareUrl = encodeURIComponent(location.href);
    const encodedShareText = encodeURIComponent(shareText);

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <section class="quiz" aria-label="Token logo quiz result">
        <div class="result">
          <div class="rank">${rank}</div>
          <p class="eyebrow">${this.category} · ${DIFFICULTIES[this.difficulty].label} run ${this.endedByTimeout ? "timed out" : "complete"}</p>
          <h2>${title}</h2>
          <div class="result-hero">
            <div class="accuracy-ring" style="--accuracy:${percentage}"><strong>${percentage}%</strong></div>
            <div class="result-copy"><div class="big">${this.score}</div><span>points · personal best ${best}</span></div>
          </div>
          <div class="run-grid" aria-label="${this.correctAnswers} of ${levelsPlayed} correct">
            ${this.answerHistory.map((correct) => `<span class="run-dot ${correct ? "correct" : ""}"></span>`).join("")}
          </div>
          <div class="stats">
            <div class="stat"><strong>${levelsPlayed}</strong><span>Levels reached</span></div>
            <div class="stat"><strong>${this.bestStreak}</strong><span>Best streak</span></div>
            <div class="stat"><strong>${average}s</strong><span>Avg. answer</span></div>
          </div>
          <div class="streak-callout">
            <strong>${this.bestStreak}-logo streak</strong>
            <span>${this.getStreakMessage()}</span>
          </div>
          <div class="knowledge-score">
            <span>Knowledge score</span>
            <strong>${knowledgeScore}</strong>
            <small>${discoveredProjects} projects · ${discoveredCategories} categories discovered this run</small>
          </div>
          ${learnedProjects.length ? `
            <div class="collection">
              <div class="collection-heading"><strong>Learned Projects Collection</strong><span>${learnedProjects.length} collected</span></div>
              <div class="collection-grid">
                ${learnedProjects.slice(0, 8).map((project) => `
                  <a class="collection-card" href="https://iq.wiki/wiki/${project.wiki}" target="_blank" rel="noopener noreferrer">
                    <img src="${project.image}" alt="">
                    <span><strong>${project.name}</strong><small>${project.category}</small></span>
                  </a>
                `).join("")}
              </div>
            </div>
          ` : ""}
          ${missedProjects.length ? `
            <div class="review">
              <div class="review-heading"><strong>You missed ${missedProjects.length} ${missedProjects.length === 1 ? "project" : "projects"}</strong><span>Turn misses into wiki knowledge</span></div>
              <div class="review-grid">
                ${missedProjects.slice(0, 8).map((token) => `
                  <a class="review-card" href="https://iq.wiki/wiki/${token.wiki}" target="_blank" rel="noopener noreferrer">
                    <strong>${token.name} <small>${token.symbol}</small></strong>
                    <span>${this.getEducationalDescription(token)}</span>
                    <em>Read on IQ.wiki →</em>
                  </a>
                `).join("")}
              </div>
            </div>
          ` : ""}
          <p class="sub">Fast answers and streaks can push your score above ${maxBaseScore}.</p>
          <div class="challenge-card">
            <p class="eyebrow">Share your score</p>
            <strong>I got “${identity.name}” on the IQ.wiki Crypto Logo Quiz.</strong>
            <p>${this.correctAnswers}/${levelsPlayed} logos recognized. Can you beat me?</p>
            <div class="share-links">
              <a class="share-link" href="https://twitter.com/intent/tweet?text=${encodedShareText}&url=${shareUrl}" target="_blank" rel="noopener noreferrer">Share on X</a>
              <button class="share-link copy-share">Challenge a friend</button>
            </div>
          </div>
          <div class="result-actions">
            <button class="restart">Play again</button>
          </div>
          <button class="restart secondary">Change mode</button>
        </div>
      </section>
    `;
    const [restart, change] = this.shadowRoot.querySelectorAll(".restart");
    restart.addEventListener("click", () => this.start());
    change.addEventListener("click", () => this.renderStart());
    this.shadowRoot.querySelector(".copy-share").addEventListener("click", () => this.copyChallenge(percentage));
    this.dispatchEvent(new CustomEvent("token-quiz-complete", {
      bubbles: true,
      detail: { score: this.score, levels: levelsPlayed, difficulty: this.difficulty, category: this.category, knowledgeScore, discoveredProjects, discoveredCategories },
    }));
  }

  getShareText(percentage) {
    const grid = this.answerHistory.slice(-10).map((correct) => correct ? "🟩" : "🟥").join("");
    const identity = this.getResultIdentity(percentage);
    return `I recognized ${this.correctAnswers}/${this.responseTimes.length} crypto logos before time ran out.\nResult: ${identity.name}\n${grid}\nCan you beat me?`;
  }

  getEducationalDescription(token) {
    const description = token.description || token.hint || "";
    if (this.isGenericDescription(description)) {
      return `${token.name} is listed in IQ.wiki's ${token.category} category. Open its community wiki to explore what it does and how it works.`;
    }
    return description;
  }

  getLearnedProjects() {
    try {
      const projects = JSON.parse(localStorage.getItem("iq-token-quiz-learned") || "[]");
      return Array.isArray(projects) ? projects : [];
    } catch {
      return [];
    }
  }

  rememberLearnedProject(token) {
    const id = token.wiki || token.symbol;
    if (!this.discovered.some((project) => (project.wiki || project.symbol) === id)) {
      this.discovered.push(token);
    }

    const saved = this.getLearnedProjects().filter((project) => (project.wiki || project.symbol) !== id);
    saved.unshift({
      name: token.name,
      symbol: token.symbol,
      image: this.imageUrl(token),
      wiki: token.wiki,
      category: token.category,
    });

    try {
      localStorage.setItem("iq-token-quiz-learned", JSON.stringify(saved.slice(0, 100)));
    } catch {
      // The current run still tracks discoveries when storage is unavailable.
    }
  }

  async copyChallenge(percentage) {
    const button = this.shadowRoot.querySelector(".copy-share");
    try {
      await navigator.clipboard.writeText(`${this.getShareText(percentage)}\n${location.href}`);
      button.textContent = "Challenge link copied";
    } catch {
      button.textContent = "Copy unavailable";
    }
  }

}

customElements.define("iq-token-quiz", IqTokenQuiz);
