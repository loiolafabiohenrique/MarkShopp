const offers = [
  {
    title: "O som que transforma qualquer rolê! ",
    category: "Áudio e Vídeo",
    description: "Potência, qualidade e muita energia para curtir seus melhores momentos!",
    emoji: "📻",
    art: "black",
    tags: ["boombox", "boombox 3", "oferta", "a prova d'água", "áudio", "caixinha bluetooth", "jbl"],
    videoUrl: "https://www.youtube.com/shorts/H6xJ-EHHbic?feature=share",
    affiliateUrl: "https://meli.la/14RB3W6"
  },
  {
    title: "Sua sala merece esse upgrade",
    category: "Áudio e Vídeo",
    description: "Transforme seus momentos de descanso em uma experiência incrível!",
    emoji: "📺",
    art: "sand",
    tags: ["smartv", "tv", "oferta", "philco", "rokutv"],
    videoUrl: "https://youtube.com/shorts/krcwAomCCQw?si=bQw_GtffjrOInyDz",
    affiliateUrl: "https://meli.la/1XbzzDi"
  },
  {
    title: "Fone sem fio para o dia a dia",
    category: "Tecnologia",
    description: "Uma ideia para curtir suas músicas e podcasts em qualquer lugar.",
    emoji: "🎧",
    art: "blue",
    tags: ["fone de ouvido", "bluetooth", "headphone", "earbuds", "música", "áudio"],
    videoUrl: "https://www.youtube.com/shorts/v1mqlDPQ_4o?feature=share",
    affiliateUrl: "https://s.shopee.com.br/5VY5xgwqkb"
  },
  {
    title: "Luminária para renovar o ambiente",
    category: "Casa",
    description: "Inspiração para deixar seu cantinho mais aconchegante.",
    emoji: "🏠",
    art: "orange",
    tags: ["luz", "iluminação", "lâmpada", "abajur", "decoração", "quarto", "sala"],
    videoUrl: "https://www.youtube.com/shorts/U7U1dUiEUHw?feature=share",
    affiliateUrl: "https://s.shopee.com.br/1qenYBwDhn"
  },
  {
    title: "Uma ideia para seu autocuidado",
    category: "Beleza e Saúde",
    description: "Adeus, pontas secas! Esse Kit com 11 óleos salva qualquer cabelo. 🔗 Link fixado",
    emoji: "🧴",
    art: "pink",
    tags: ["cabelo", "óleo capilar", "pontas secas", "hidratação", "tratamento"],
    videoUrl: "https://www.youtube.com/shorts/Anv9Ps3Yu3s?feature=share",
    affiliateUrl: "https://s.shopee.com.br/qmGItuDMB"
  },
  {
    title: "Detalhes que completam o look",
    category: "Moda",
    description: "Inspiração para combinar conforto, personalidade e estilo.",
    emoji: "👗",
    art: "sand",
    tags: ["roupa", "look", "feminino", "estilo", "outfit"],
    videoUrl: "https://youtube.com/shorts/-vxKk5d4DaM?is=VgoZEQqnu3gmZoNf",
    affiliateUrl: "https://s.shopee.com.br/3qPrz7D8xj"
  },
  {
    title: "Sua música nunca mais será a mesma!",
    category: "Tecnologia",
    description: "Imagine sentir cada batida com graves marcantes e liberdade para curtir suas músicas favoritas onde quiser!",
    emoji: "🎧",
    art: "blue",
    tags: ["fone bluetooth", "kaidi kd780", "fone sem fio", "tws", "graves potentes"],
    videoUrl: "https://youtube.com/shorts/ydTbu2eQ4Dk?si=Vj-8MB8y7KmpXERJ",
    affiliateUrl: "https://meli.la/1z6pzFD"
  },
  {
    title: "Quer escurecer seu quarto de verdade?",
    category: "Casa",
    description: "Bloqueie até 100% da claridade externa e garanta noites de sono mais tranquilas",
    emoji: "🏠",
    art: "green",
    tags: ["cortina", "blackout", "janela", "quarto", "sono"],
    videoUrl: "https://youtube.com/shorts/dlsMVL2YfAo?is=OYrFK32bK98svQ9j",
    affiliateUrl: "https://meli.la/2kYGVDH"
  },
  {
    title: "Sua festa merece essa potência toda!",
    category: "Áudio e Vídeo",
    description: "Prepare-se para sentir cada batida e transformar qualquer encontro em um verdadeiro evento!",
    emoji: "📻",
    art: "black",
    tags: ["caixa de som", "boombox", "boombox plus", "aiwa", "aiwa bbs-01-lbl", "bbs-01-lbl", "200w", "200 watts", "bluetooth", "30h", "30 horas de bateria", "ip66", "resistente a agua", "a prova de poeira", "usb", "rgb", "iluminacao rgb", "caixa de som portatil", "som potente", "festa", "area externa", "audio"],
    videoUrl: "https://youtube.com/shorts/SCoMv-2Lmz0?si=hEYdxzjIbBlDZst4",
    affiliateUrl: "https://meli.la/1ED3JCT"
  },
  {
    title: "Cada segundo conta no seu estilo",
    category: "Acessórios",
    description: "Quem controla o próprio tempo impõe respeito — garanta o relógio que fecha o visual.",
    emoji: "⌚",
    art: "purple",
    tags: ["relógio", "pulso", "masculino", "presente"],
    videoUrl: "https://youtube.com/shorts/5N-pwTzpauo?is=NrYlGzejWi_maVZ1",
    affiliateUrl: "https://meli.la/1chEC8H"
  },
  {
    title: "Kit Wella Invigo Nutri Enrich",
    category: "Beleza e Saúde",
    description: "Adeus, ressecamento! Brilho e maciez de salão com o Kit Wella Invigo Nutri-Enrich",
    emoji: "🧴",
    art: "pink",
    tags: ["shampoo", "xampu", "condicionador", "máscara", "cabelo", "wella"],
    videoUrl: "https://www.youtube.com/shorts/WENd1D5RElY?feature=share",
    affiliateUrl: "https://s.shopee.com.br/9V4EeYaiJs"
  },
  {
    title: "Fôlego de sobra onde os outros travam",
    category: "Tecnologia",
    description: "16 GB de memória sobram para o que vier — garanta a sua e rode os lançamentos sem engasgos.",
    emoji: "🎧",
    art: "black",
    tags: ["placa de vídeo", "gpu", "pc gamer", "jogos", "radeon", "amd", "informática"],
    videoUrl: "https://youtube.com/shorts/EDr8afEvuyE?is=H2DWdrxTRIUTm0Jq",
    affiliateUrl: "https://meli.la/27nvwQZ"
  },
  {
    title: "Banho quente no ponto certo sem pesar no bolso",
    category: "Casa",
    description: "Jato amplo, ajuste fino de temperatura e economia real em 127V ou 220V.",
    emoji: "🏠",
    art: "red",
    tags: ["chuveiro", "ducha", "banheiro", "banho", "127v", "220v"],
    videoUrl: "https://youtube.com/shorts/kL9vf6Uy85s?is=36NJ-ejZpXOQ3_JR",
    affiliateUrl: "https://meli.la/1yXQh3F"
  },
  {
    title: "Foco blindado e mente ativa o dia inteiro",
    category: "Beleza e Saúde",
    description: "Alta concentração para memória, raciocínio rápido e saúde cardiovascular",
    emoji: "🧴",
    art: "pink",
    tags: ["suplemento", "foco", "memória", "cérebro", "coração"],
    videoUrl: "https://youtube.com/shorts/dSZDjWso0O4?is=J1YK557U0ZLCbOy-",
    affiliateUrl: "https://meli.la/1BLxhD7"
  },
  {
    title: "Conforto que combina com qualquer look do dia",
    category: "Moda",
    description: "Maciez para encarar a rotina e versatilidade para usar em qualquer ocasião",
    emoji: "👗",
    art: "sand",
    tags: ["roupa", "conforto", "casual", "dia a dia"],
    videoUrl: "https://youtube.com/shorts/WIDEIj3Js6o?is=qwjQFxoYtATE_Ga2",
    affiliateUrl: "https://meli.la/1V5Y94h"
  },
  {
    title: "Aguenta até 150K",
    category: "Casa",
    description: "Cinco prateleiras firmes em aço para organizar estoque, ferramentas ou caixa pesada",
    emoji: "🏠",
    art: "green",
    tags: ["estante", "prateleira", "aço", "organizador", "garagem", "estoque"],
    videoUrl: "https://youtube.com/shorts/3zNF1Hgr4Hg?is=gx-gyeN9OrC1BQKs",
    affiliateUrl: "https://s.shopee.com.br/60UNGJVJK7"
  },
  {
    title: "Visual marcante com proteção total contra o sol",
    category: "Acessórios",
    description: "Armação leve em metal com corte hexagonal, lentes UV400 e cores versáteis para elevar qualquer visual.",
    emoji: "⌚",
    art: "purple",
    tags: ["óculos de sol", "uv400", "masculino", "feminino", "verão"],
    videoUrl: "https://youtube.com/shorts/pQsy-XJnfYA?is=q4px_rRc-1inL3CJ",
    affiliateUrl: "https://s.shopee.com.br/1LiXiHD04O"
  },
  {
    title: "Pele limpa e protegida o dia inteiro",
    category: "Beleza e Saúde",
    description: "Combina limpeza profunda, ação direta em cravos e espinhas e proteção solar FPS 60",
    emoji: "🧴",
    art: "pink",
    tags: ["sabonete", "protetor solar", "acne", "cravos", "espinhas", "skincare", "rosto"],
    videoUrl: "https://youtube.com/shorts/fktg8yeQsy0?is=yeYcCtASAQuHrpNZ",
    affiliateUrl: "https://s.shopee.com.br/5AvGHhtSIe"
  },
  {
    title: "Seus passos merecem esse upgrade!",
    category: "Esportes e Fitness",
    description: "Mais conforto, estilo e disposição para acompanhar sua rotina",
    emoji: "🚴",
    art: "white",
    tags: ["tenis de corrida", "adidas questar 4", "tenis masculino", "corrida", "adidas"],
    videoUrl: "https://youtube.com/shorts/RasGdnG3Wbw?si=3_i4AyukEDPvqO4h",
    affiliateUrl: "https://meli.la/2amiHyW"
  },
  {
    title: "Seu melhor amigo merece esse cuidado",
    category: "Animais",
    description: "Mais tranquilidade para você e proteção contra pulgas e carrapatos para seu companheiro de quatro patas",
    emoji: "🐶",
    art: "blue",
    tags: ["antipulgas", "simparic 10mg", "caes 2.6 a 5kg", "carrapatos", "comprimido"],
    videoUrl: "https://youtube.com/shorts/sVr9fEUswTM?si=x8Uo6KoH7B9mvHi1",
    affiliateUrl: "https://meli.la/2Ghfa8P"
  },
  {
    title: "Sua casa limpa sem esforço!",
    category: "Eletrodomésticos",
    description: "Mais praticidade, menos trabalho e aquele toque de tecnologia que toda casa merece!",
    emoji: "🔌",
    art: "green",
    tags: ["robo aspirador", "wap robot w90", "varre aspira passa pano", "30w", "preto"],
    videoUrl: "https://youtube.com/shorts/zSnkuya7Yso?si=nL75dUg7ftAC4mzu",
    affiliateUrl: "https://meli.la/1k5rZfi"
  },
  {
    title: "O segredo para facilitar sua vida na cozinha!",
    category: "Eletrodomésticos",
    description: "Mais praticidade, potência e rapidez para preparar suas receitas favoritas! 🍓🥤",
    emoji: "🔌",
    art: "black",
    tags: ["liquidificador", "mondial turbo power", "mondial l-99 fb", "550w", "cozinha"],
    videoUrl: "https://youtube.com/shorts/hbfIZN0MbJ8?si=K9gzNWQvmt4CaSnx",
    affiliateUrl: "https://meli.la/1LBe5VY"
  },
  {
    title: "Cozinha prática e moderna!",
    category: "Eletrodomésticos",
    description: "Prepare suas receitas com facilidade e estilo com a panela de pressão elétrica da Electrolux",
    emoji: "🍳",
    art: "red",
    tags: ["panela de pressao eletrica", "electrolux pcc20", "rita lobo", "6 litros", "digital preta"],
    videoUrl: "https://youtube.com/shorts/_bas2gvk81o?si=t08xptDApiSLhRxK",
    affiliateUrl: "https://meli.la/2VD36sx"
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
  {
    title: "",
    category: "",
    description: "",
    emoji: "",
    art: "",
    tags: [],
    videoUrl: "",
    affiliateUrl: ""
  },
];

const videoList = document.querySelector("#video-list");
const videoPlayer = document.querySelector("#video-player");
const playerColumn = document.querySelector(".player-column");
const searchInput = document.querySelector("#video-search");
const emptyState = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
const categoryTabs = [...document.querySelectorAll(".category-tab")];

let selectedCategory = "Todos";
let selectedOffer = null;
let activeOffer = null;
let toastTimeout;
let wheelLocked = false;
let touchStartY = null;
let youtubeApiPromise;
let playbackTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function getYouTubeId(videoUrl) {
  try {
    const url = new URL(videoUrl);
    const host = url.hostname.toLowerCase();
    let videoId = "";

    if (host === "youtu.be") {
      videoId = url.pathname.slice(1);
    } else if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      if (url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/")[2];
      } else if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") || "";
      } else if (url.pathname.startsWith("/embed/")) {
        videoId = url.pathname.split("/")[2];
      }
    }

    return /^[\w-]{11}$/.test(videoId) ? videoId : "";
  } catch {
    return "";
  }
}

function makeButton(className, label, icon) {
  const button = document.createElement("button");
  button.className = className;
  button.type = "button";
  button.setAttribute("aria-label", label);

  const circle = document.createElement("span");
  circle.className = "action-button__circle";
  circle.setAttribute("aria-hidden", "true");
  circle.textContent = icon;

  const caption = document.createElement("span");
  caption.className = "action-button__label";
  caption.textContent = label;

  button.append(circle, caption);
  return { button, circle, caption };
}

function setActionIcon(container, name) {
  const paths = {
    volume: ["M4 9v6h3l5 4V5l-5 4H4z", "M16 9a5 5 0 0 1 0 6", "M18.5 6.5a9 9 0 0 1 0 11"],
    muted: ["M4 9v6h3l5 4V5l-5 4H4z", "m16 9 5 6", "m21 9-5 6"],
    play: ["M8 5.5v13l10-6.5-10-6.5z"],
    pause: ["M7.5 5.5h3v13h-3z", "M13.5 5.5h3v13h-3z"]
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("action-icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "#101820");
  svg.setAttribute("stroke-width", "1.7");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  paths[name].forEach((pathData) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathData);
    svg.append(path);
  });
  container.replaceChildren(svg);
}

function syncSoundUI(sound, isMuted, disclosure) {
  sound.button.dataset.muted = String(isMuted);
  sound.button.setAttribute("aria-pressed", String(!isMuted));
  sound.button.setAttribute("aria-label", isMuted ? "Ativar som" : "Desativar som");
  setActionIcon(sound.circle, isMuted ? "muted" : "volume");
  sound.caption.textContent = isMuted ? "Som desligado" : "Som ligado";

  if (disclosure) {
    disclosure.textContent = isMuted ? "Toque em ativar som para ouvir o áudio." : "";
  }
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        resolve(window.YT);
        if (typeof previousCallback === "function") previousCallback();
      };

      let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.onerror = () => reject(new Error("Não foi possível carregar a API do YouTube."));
        document.head.append(script);
      }
    });
  }

  return youtubeApiPromise;
}

function formatTime(seconds) {
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainder = totalSeconds % 60;
  const paddedMinutes = String(minutes).padStart(2, "0");
  const paddedSeconds = String(remainder).padStart(2, "0");

  return hours > 0
    ? `${hours}:${paddedMinutes}:${paddedSeconds}`
    : `${paddedMinutes}:${paddedSeconds}`;
}

function makeVideoListItem(offer) {
  const button = document.createElement("button");
  button.className = `video-list-item${offer === selectedOffer ? " is-active" : ""}`;
  button.type = "button";
  button.setAttribute("aria-current", String(offer === selectedOffer));

  const thumbnail = document.createElement("span");
  thumbnail.className = `video-thumbnail video-thumbnail--${offer.art}`;
  const emoji = document.createElement("span");
  emoji.className = "video-thumbnail__emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = offer.emoji;
  const playIcon = document.createElement("span");
  playIcon.className = "video-thumbnail__play";
  playIcon.setAttribute("aria-hidden", "true");
  playIcon.textContent = "▶";
  const videoId = getYouTubeId(offer.videoUrl);
  const thumbnailUrl = offer.thumbnailUrl || (videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : "");

  if (thumbnailUrl) {
    const image = document.createElement("img");
    image.className = "video-thumbnail__image";
    image.src = thumbnailUrl;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => {
      image.remove();
      thumbnail.prepend(emoji);
    }, { once: true });
    thumbnail.append(image, playIcon);
  } else {
    thumbnail.append(emoji, playIcon);
  }

  const details = document.createElement("span");
  details.className = "video-list-item__details";
  const category = document.createElement("span");
  category.className = "video-list-item__category";
  category.textContent = offer.category;
  const title = document.createElement("span");
  title.className = "video-list-item__title";
  title.textContent = offer.title;
  details.append(category, title);
  button.append(thumbnail, details);
  button.addEventListener("click", () => {
    selectedOffer = offer;
    renderApp();
  });
  return button;
}

function renderPlayer(offer) {
  window.clearInterval(playbackTimer);

  if (!offer) {
    const message = document.createElement("div");
    message.className = "player-empty";
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "⌕";
    const text = document.createElement("p");
    text.textContent = "Nenhum vídeo corresponde à sua busca.";
    message.append(icon, text);
    videoPlayer.replaceChildren(message);
    return;
  }

  const stage = document.createElement("div");
  stage.className = `video-stage video-visual--${offer.art}`;
  const visual = document.createElement("div");
  visual.className = `video-visual video-visual--${offer.art}`;

  const emoji = document.createElement("span");
  emoji.className = "video-visual__emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = offer.emoji;
  const hint = document.createElement("span");
  hint.className = "video-visual__hint";
  hint.textContent = offer.videoUrl ? "" : "Vídeo em breve";
  visual.append(emoji, hint);

  const startsMuted = offers.indexOf(offer) === 0;
  const videoId = getYouTubeId(offer.videoUrl);
  let fileVideo = null;
  let embeddedVideo = null;
  let embeddedPlayer = null;
  let embeddedPlayerReady = false;

  if (offer.videoUrl && videoId) {
    embeddedVideo = document.createElement("iframe");
    embeddedVideo.className = "video-embed";
    embeddedVideo.title = `Vídeo: ${offer.title}`;
    embeddedVideo.allow = "autoplay; encrypted-media; picture-in-picture";
    embeddedVideo.referrerPolicy = "strict-origin-when-cross-origin";
    embeddedVideo.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=${startsMuted ? 1 : 0}&loop=1&playlist=${videoId}&playsinline=1&controls=0&enablejsapi=1&rel=0`;
  } else if (offer.videoUrl) {
    fileVideo = document.createElement("video");
    fileVideo.className = "video-file";
    fileVideo.src = offer.videoUrl;
    fileVideo.autoplay = true;
    fileVideo.loop = true;
    fileVideo.muted = startsMuted;
    fileVideo.playsInline = true;
    fileVideo.preload = "metadata";
  }

  const gradient = document.createElement("div");
  gradient.className = "video-gradient";
  const caption = document.createElement("div");
  caption.className = "video-caption";
  const category = document.createElement("span");
  category.className = "video-caption__category";
  category.textContent = offer.category;
  const title = document.createElement("h2");
  title.textContent = offer.title;
  const description = document.createElement("p");
  description.textContent = offer.description;
  const disclosure = document.createElement("span");
  disclosure.className = "video-caption__sound-note";

  caption.append(category, title, description, disclosure);

  const actions = document.createElement("div");
  actions.className = "video-actions";
  const sound = makeButton("action-button sound-toggle", "Ativar som", "");
  syncSoundUI(sound, startsMuted, offer.videoUrl ? disclosure : null);

  sound.button.addEventListener("click", () => {
    const isMuted = sound.button.dataset.muted !== "true";
    syncSoundUI(sound, isMuted, disclosure);

    if (fileVideo) {
      fileVideo.muted = isMuted;
      if (!isMuted && fileVideo.paused) {
        fileVideo.play().catch(() => showToast("Seu navegador bloqueou a reprodução. Toque em reproduzir."));
      }
    }
    if (embeddedVideo && embeddedVideo.contentWindow) {
      embeddedVideo.contentWindow.postMessage(JSON.stringify({
        event: "command",
        func: isMuted ? "mute" : "unMute",
        args: []
      }), "*");
    }
  });

  const playback = makeButton("action-button playback-toggle", "Pausar vídeo", "");
  setActionIcon(playback.circle, "pause");
  playback.button.dataset.paused = "false";
  playback.caption.textContent = "Pausar";

  if (!offer.videoUrl) {
    sound.button.disabled = true;
    sound.button.setAttribute("aria-label", "Som indisponível");
    sound.caption.textContent = "Som indisponível";
    playback.button.disabled = true;
    playback.button.setAttribute("aria-label", "Vídeo em breve");
    setActionIcon(playback.circle, "play");
    playback.caption.textContent = "Vídeo em breve";
  }

  playback.button.addEventListener("click", () => {
    if (fileVideo) {
      if (fileVideo.paused) {
        fileVideo.play().catch(() => showToast("Seu navegador bloqueou a reprodução. Toque novamente."));
        playback.button.dataset.paused = "false";
        setActionIcon(playback.circle, "pause");
        playback.button.setAttribute("aria-label", "Pausar vídeo");
        playback.caption.textContent = "Pausar";
      } else {
        fileVideo.pause();
        playback.button.dataset.paused = "true";
        setActionIcon(playback.circle, "play");
        playback.button.setAttribute("aria-label", "Reproduzir vídeo");
        playback.caption.textContent = "Reproduzir";
      }
    } else if (embeddedVideo && embeddedVideo.contentWindow) {
      const paused = playback.button.dataset.paused === "true";
      embeddedVideo.contentWindow.postMessage(JSON.stringify({
        event: "command",
        func: paused ? "playVideo" : "pauseVideo",
        args: []
      }), "*");
      playback.button.dataset.paused = String(!paused);
      setActionIcon(playback.circle, paused ? "pause" : "play");
      playback.button.setAttribute("aria-label", paused ? "Pausar vídeo" : "Reproduzir vídeo");
      playback.caption.textContent = paused ? "Pausar" : "Reproduzir";
    } else {
      showToast("Adicione um vídeo compatível ao feed em script.js.");
    }
  });

  const offerButton = document.createElement("button");
  offerButton.className = "offer-button";
  offerButton.type = "button";
  offerButton.setAttribute("aria-label", offer.affiliateUrl ? "Abrir oferta do produto" : "Oferta ainda não cadastrada");
  offerButton.textContent = "↗";
  const offerLabel = document.createElement("span");
  offerLabel.className = "action-button__label";
  offerLabel.textContent = offer.affiliateUrl ? "Ver oferta" : "Oferta em breve";
  if (offer.affiliateUrl) {
    offerButton.addEventListener("click", () => {
      window.open(offer.affiliateUrl, "_blank", "noopener,noreferrer");
    });
  } else {
    offerButton.setAttribute("aria-disabled", "true");
    offerButton.addEventListener("click", () => showToast("Adicione o link de afiliado deste produto em script.js."));
  }

  const share = makeButton("action-button share-toggle", "Compartilhar", "");
  const shareIcon = document.createElement("img");
  shareIcon.className = "share-icon";
  shareIcon.src = "icone-compartilhar.png";
  shareIcon.alt = "";
  shareIcon.setAttribute("aria-hidden", "true");
  share.circle.replaceChildren(shareIcon);
  if (offer.affiliateUrl) {
    share.button.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: offer.title,
            text: "Confira esta oferta no MarkShopp",
            url: offer.affiliateUrl
          });
        } catch (error) {
          if (!error || error.name !== "AbortError") {
            showToast("Não foi possível compartilhar o link da oferta.");
          }
        }
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(offer.affiliateUrl)
          .then(() => showToast("Link de afiliado copiado."))
          .catch(() => showToast("Não foi possível copiar o link da oferta."));
        return;
      }

      showToast("Compartilhamento não está disponível neste navegador.");
    });
  } else {
    share.button.disabled = true;
    share.button.setAttribute("aria-label", "Link de afiliado indisponível");
    share.caption.textContent = "Indisponível";
  }

  actions.append(sound.button, playback.button, offerButton, offerLabel, share.button);

  const seekBar = document.createElement("div");
  seekBar.className = "video-seek";
  const seekInput = document.createElement("input");
  seekInput.className = "video-seek__input";
  seekInput.type = "range";
  seekInput.min = "0";
  seekInput.max = "1000";
  seekInput.value = "0";
  seekInput.disabled = true;
  seekInput.setAttribute("aria-label", "Avançar ou retroceder o vídeo");
  const seekTime = document.createElement("div");
  seekTime.className = "video-seek__time";
  const currentTime = document.createElement("span");
  currentTime.textContent = "00:00";
  const durationTime = document.createElement("span");
  durationTime.textContent = "00:00";
  seekTime.append(currentTime, durationTime);
  seekBar.append(seekInput, seekTime);

  let isSeeking = false;
  function getDuration() {
    if (fileVideo && Number.isFinite(fileVideo.duration)) return fileVideo.duration;
    return embeddedPlayerReady ? embeddedPlayer.getDuration() : 0;
  }

  function updateSeekBar(time, duration) {
    if (!Number.isFinite(time) || !Number.isFinite(duration) || duration <= 0) return;

    const safeTime = Math.max(0, Math.min(time, duration));
    const progress = safeTime / duration;
    seekInput.disabled = false;
    seekInput.style.setProperty("--seek-progress", `${progress * 100}%`);
    if (!isSeeking) {
      seekInput.value = String(Math.round(progress * Number(seekInput.max)));
      currentTime.textContent = formatTime(safeTime);
    }
    durationTime.textContent = formatTime(duration);
  }

  seekInput.addEventListener("input", () => {
    isSeeking = true;
    const duration = getDuration();
    const targetTime = Number(seekInput.value) / Number(seekInput.max) * duration;
    seekInput.style.setProperty("--seek-progress", `${seekInput.value / Number(seekInput.max) * 100}%`);
    currentTime.textContent = formatTime(targetTime);
  });

  seekInput.addEventListener("change", () => {
    const targetTime = Number(seekInput.value) / Number(seekInput.max) * getDuration();
    isSeeking = false;

    if (fileVideo) {
      fileVideo.currentTime = targetTime;
    } else if (embeddedPlayerReady) {
      embeddedPlayer.seekTo(targetTime, true);
    }
  });

  if (fileVideo) {
    fileVideo.addEventListener("loadedmetadata", () => updateSeekBar(0, fileVideo.duration));
    fileVideo.addEventListener("timeupdate", () => updateSeekBar(fileVideo.currentTime, fileVideo.duration));
    fileVideo.addEventListener("durationchange", () => updateSeekBar(fileVideo.currentTime, fileVideo.duration));
  }

  if (embeddedVideo) stage.append(visual, embeddedVideo);
  else if (fileVideo) stage.append(fileVideo);
  else stage.append(visual);
  stage.append(gradient, caption, actions, seekBar);
  videoPlayer.replaceChildren(stage);

  if (fileVideo) {
    fileVideo.play().catch(() => showToast("Seu navegador bloqueou a reprodução. Toque em reproduzir."));
  }

  if (embeddedVideo) {
    loadYouTubeApi().then((youtube) => {
      if (!stage.isConnected) return;

      embeddedPlayer = new youtube.Player(embeddedVideo, {
        events: {
          onReady: () => {
            if (!stage.isConnected) return;
            embeddedPlayerReady = true;
            updateSeekBar(embeddedPlayer.getCurrentTime(), embeddedPlayer.getDuration());
            playbackTimer = window.setInterval(() => {
              if (!isSeeking && embeddedPlayerReady) {
                updateSeekBar(embeddedPlayer.getCurrentTime(), embeddedPlayer.getDuration());
              }
            }, 250);
          }
        }
      });
    }).catch(() => {
      if (stage.isConnected) showToast("Não foi possível carregar os controles do vídeo do YouTube.");
    });
  }
}

function normalizeText(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

function getFilteredOffers() {
  const query = normalizeText(searchInput.value.trim());
  return offers.filter((offer) => {
    const matchesCategory = selectedCategory === "Todos" || offer.category === selectedCategory;
    const searchableText = normalizeText(`${offer.title} ${offer.category} ${offer.description} ${(offer.tags || []).join(" ")}`);
    return matchesCategory && searchableText.includes(query);
  });
}

function navigateFeed(direction) {
  const filteredOffers = getFilteredOffers();
  const currentIndex = filteredOffers.indexOf(selectedOffer);
  const nextOffer = filteredOffers[currentIndex + direction];

  if (nextOffer) {
    selectedOffer = nextOffer;
    renderApp();
  }
}

function renderApp() {
  const filteredOffers = getFilteredOffers();
  if (!filteredOffers.includes(selectedOffer)) {
    selectedOffer = filteredOffers[0] || null;
  }

  videoList.replaceChildren(...filteredOffers.map(makeVideoListItem));
  emptyState.hidden = filteredOffers.length > 0;

  if (activeOffer !== selectedOffer) {
    activeOffer = selectedOffer;
    renderPlayer(activeOffer);
  }
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedCategory = tab.dataset.category;
    categoryTabs.forEach((categoryTab) => {
      const active = categoryTab === tab;
      categoryTab.classList.toggle("is-active", active);
      categoryTab.setAttribute("aria-pressed", String(active));
    });
    renderApp();
  });
});

searchInput.addEventListener("input", renderApp);

const mobileLayout = window.matchMedia("(max-width: 650px)");

function placeSearch() {
  const search = searchInput.closest(".video-search");
  if (mobileLayout.matches) {
    document.querySelector(".category-nav").before(search);
  } else {
    videoList.before(search);
  }
}

mobileLayout.addEventListener("change", placeSearch);
placeSearch();

playerColumn.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) < 20 || wheelLocked) return;

  event.preventDefault();
  wheelLocked = true;
  navigateFeed(event.deltaY > 0 ? 1 : -1);
  window.setTimeout(() => {
    wheelLocked = false;
  }, 450);
}, { passive: false });

playerColumn.addEventListener("touchstart", (event) => {
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

playerColumn.addEventListener("touchend", (event) => {
  if (touchStartY === null) return;

  const deltaY = event.changedTouches[0].clientY - touchStartY;
  touchStartY = null;
  if (Math.abs(deltaY) >= 50) {
    navigateFeed(deltaY < 0 ? 1 : -1);
  }
}, { passive: true });

renderApp();
