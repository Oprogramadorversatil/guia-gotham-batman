const shows = [
  {
    rank: 1,
    title: "Batman: A Série Animada",
    url: "https://en.wikipedia.org/wiki/Batman:_The_Animated_Series",
    image: "batman-serie-animada.jpeg",
    year: "1992–1995",
    studio: "A animação que redefiniu o herói",
    period: "classicos",
    tag: "A essencial",
    summary: "Visual inspirado no noir, histórias maduras e uma Gotham inesquecível. Um marco que apresentou ao público uma das versões mais queridas do Batman.",
    identity: "Pintado sobre papel preto com estética noir atemporal, trilha orquestral marcante e atmosfera sombria.",
    history: "Elevou o padrão das animações de super-heróis, deu profundidade trágica aos vilões clássicos e apresentou a voz definitiva de Kevin Conroy e a estreia de Arlequina."
  },
  {
    rank: 2,
    title: "Batman do Futuro",
    url: "https://en.wikipedia.org/wiki/Batman_Beyond",
    image: "batman-do-futuro.jpeg",
    year: "1999–2001",
    studio: "Um novo protetor para Gotham",
    period: "classicos",
    tag: "Cult",
    summary: "Décadas à frente, o jovem Terry McGinnis assume o manto sob a orientação de um Bruce Wayne mais velho. Ficção científica com coração.",
    identity: "Ficção científica cyberpunk com estética neon, ritmo ágil e forte carga dramática.",
    history: "Traz um traje tecnológico avançado em uma Neo-Gotham futurista e constrói uma relação emocionante de legado e redenção entre Terry e Bruce."
  },
  {
    rank: 3,
    title: "The New Batman Adventures",
    url: "https://en.wikipedia.org/wiki/The_New_Batman_Adventures",
    image: "the-new-batman-adventures.jpeg",
    year: "1997–1999",
    studio: "A continuação do universo animado",
    period: "classicos",
    tag: "Universo clássico",
    summary: "Uma nova fase para a equipe de Gotham, com traços renovados, novos aliados e aventuras que expandem o universo da série original.",
    identity: "Continuação direta no mesmo universo animado, com traços mais angulosos, limpos e visual integrado às demais séries da DC.",
    history: "Amplia o protagonismo da família do morcego — com Asa Noturna, Batgirl e Tim Drake — em episódios mais enxutos e dinâmicos."
  },
  {
    rank: 4,
    title: "Batman: Os Bravos e Destemidos",
    url: "https://en.wikipedia.org/wiki/Batman:_The_Brave_and_the_Bold",
    image: "batman-os-bravos-e-destemidos.jpeg",
    year: "2008–2011",
    studio: "Aventura e ação em quadrinhos",
    period: "modernos",
    tag: "Mais divertida",
    summary: "Uma celebração colorida da história dos quadrinhos, com Batman formando dupla com heróis de todo o universo DC.",
    identity: "Homenagem vibrante à Era de Prata dos quadrinhos, com cores vivas, humor inteligente e ação ininterrupta.",
    history: "Cada episódio une Batman a diferentes heróis da DC, equilibrando aventura clássica com referências criativas aos quadrinhos."
  },
  {
    rank: 5,
    title: "The Batman",
    url: "https://en.wikipedia.org/wiki/The_Batman_(TV_series)",
    image: "the-batman.jpeg",
    year: "2004–2008",
    studio: "Uma releitura cheia de energia",
    period: "modernos",
    tag: "Ação",
    summary: "Uma abordagem estilizada dos primeiros anos do herói, com confrontos dinâmicos e versões marcantes dos vilões de Gotham.",
    identity: "Ação de ritmo acelerado, design anguloso e uma paleta intensa dão à série uma leitura contemporânea de Gotham.",
    history: "Reimagina vilões e aliados clássicos em versões próprias e acompanha Bruce no início de sua trajetória como Batman."
  },
  {
    rank: 6,
    title: "Batman: Cruzado Encapuzado",
    url: "https://en.wikipedia.org/wiki/Batman:_Caped_Crusader",
    image: "batman-cruzado-encapuzado.jpeg",
    year: "2024–presente",
    studio: "Noir e mistério em Gotham",
    period: "modernos",
    tag: "Noir",
    summary: "Uma nova interpretação com atmosfera de época, investigação policial e foco nas raízes detetivescas do Cavaleiro das Trevas.",
    identity: "O noir de época aparece em cenários sombrios, contrastes marcados e ritmo de investigação policial.",
    history: "Recupera o Batman detetive e apresenta novas interpretações dos aliados e antagonistas de Gotham."
  },
  {
    rank: 7,
    title: "Harley Quinn",
    url: "https://en.wikipedia.org/wiki/Harley_Quinn_(TV_series)",
    image: "harley-quinn.jpeg",
    year: "2019–presente",
    studio: "Gotham por outro ponto de vista",
    period: "modernos",
    tag: "Humor adulto",
    summary: "Comédia irreverente que acompanha Harley e sua turma — com Batman e os habitantes de Gotham em participações nada convencionais.",
    identity: "Animação adulta de humor ácido, ritmo rápido e cores vibrantes, narrada a partir do ponto de vista de Harley.",
    history: "Dá protagonismo à Harley Quinn e transforma os vilões e heróis de Gotham em uma equipe caótica de anti-heróis."
  },
  {
    rank: 8,
    title: "Liga da Justiça Sem Limites",
    url: "https://en.wikipedia.org/wiki/Justice_League_Unlimited",
    image: "liga-da-justica-sem-limites.jpeg",
    year: "2004–2006",
    studio: "O Batman ao lado da Liga",
    period: "classicos",
    tag: "Equipe",
    summary: "O estrategista de Gotham brilha entre heróis e ameaças cósmicas, em histórias que ampliam o universo animado da DC.",
    identity: "Ação de super-heróis em escala ampla, com visual consistente e episódios que alternam entre aventura, ficção científica e drama.",
    history: "Expande o universo animado da DC e mostra como o preparo e a inteligência de Batman se destacam ao lado de grandes poderes."
  },
  {
    rank: 9,
    title: "Beware the Batman",
    url: "https://en.wikipedia.org/wiki/Beware_the_Batman",
    image: "beware-the-batman.jpeg",
    year: "2013–2014",
    studio: "Uma Gotham feita em CGI",
    period: "modernos",
    tag: "Diferente",
    summary: "Uma aventura em computação gráfica que coloca Alfred e Katana ao lado de um Batman em início de carreira contra inimigos menos conhecidos.",
    identity: "Animação em CGI com cenários geométricos, atmosfera de suspense e foco em ação e investigação.",
    history: "Traz Katana para o centro da equipe e explora adversários menos conhecidos enquanto Batman ainda constrói sua reputação."
  },
  {
    rank: 10,
    title: "Super Amigos",
    url: "https://en.wikipedia.org/wiki/Super_Friends",
    image: "super-amigos.jpeg",
    year: "1973–1986",
    studio: "O Batman das manhãs de sábado",
    period: "classicos",
    tag: "Raízes",
    summary: "Uma porta de entrada para gerações de fãs, com Batman e Robin integrando a equipe de heróis em aventuras clássicas para toda a família.",
    identity: "Aventura colorida e acessível, com tom leve, histórias diretas e o estilo característico dos desenhos de sábado de manhã.",
    history: "Apresentou Batman e Robin a gerações de espectadores como integrantes de uma equipe de heróis da DC."
  }
];

const list = document.querySelector("#show-list");
const searchInput = document.querySelector("#search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const commentForm = document.querySelector("#comment-form");
const commentNameInput = document.querySelector("#comment-name");
const commentSeriesInput = document.querySelector("#comment-series");
const commentTextInput = document.querySelector("#comment-text");
const commentStatus = document.querySelector("#comments-status");
const commentList = document.querySelector("#comment-list");
const commentStorageKey = "batman-animation-fan-comments";
let activePeriod = "todos";
let comments = [];

function renderShows() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const filteredShows = shows.filter((show) => {
    const matchesPeriod = activePeriod === "todos" || show.period === activePeriod;
    const searchableText = `${show.title} ${show.year} ${show.studio} ${show.tag} ${show.summary} ${show.identity} ${show.history}`.toLocaleLowerCase("pt-BR");
    return matchesPeriod && searchableText.includes(query);
  });

  list.innerHTML = filteredShows.map((show) => `
    <article class="show-card">
      <span class="rank" aria-label="Posição ${show.rank}">${String(show.rank).padStart(2, "0")}</span>
      <div class="show-art-frame">
        <img class="show-art" src="imagens/${show.image}" alt="Imagem de ${show.title}" loading="lazy">
      </div>
      <div class="show-info">
        <h3><a href="${show.url}" target="_blank" rel="noopener noreferrer">${show.title}</a></h3>
        <span class="show-meta">${show.year} <span aria-hidden="true">·</span> ${show.studio}</span>
      </div>
      <div class="show-details">
        <p class="show-summary">${show.summary}</p>
        <dl class="show-highlights">
          <div class="show-highlight">
            <dt>Identidade visual e tom:</dt>
            <dd>${show.identity}</dd>
          </div>
          <div class="show-highlight">
            <dt>O que marca na história:</dt>
            <dd>${show.history}</dd>
          </div>
        </dl>
      </div>
      <span class="tag">${show.tag}</span>
      <a class="card-arrow" href="${show.url}" target="_blank" rel="noopener noreferrer" aria-label="Saiba mais sobre ${show.title} (abre em nova aba)">↗</a>
    </article>
  `).join("");

  count.textContent = `${filteredShows.length} ${filteredShows.length === 1 ? "animação encontrada" : "animações encontradas"}`;
  emptyState.hidden = filteredShows.length > 0;
}

function formatCommentDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data indisponível";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(date);
}

function renderComments() {
  commentList.replaceChildren();

  if (comments.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "comment-empty";
    emptyMessage.textContent = "Ainda não há comentários. Seja o primeiro fã a compartilhar sua opinião!";
    commentList.append(emptyMessage);
    return;
  }

  comments.forEach((comment) => {
    const article = document.createElement("article");
    article.className = "comment-entry";

    const header = document.createElement("div");
    header.className = "comment-entry-header";

    const authorBlock = document.createElement("div");
    const author = document.createElement("strong");
    author.className = "comment-author";
    author.textContent = comment.name;
    authorBlock.append(author);

    const metadata = document.createElement("div");
    metadata.className = "comment-meta";
    if (comment.series) {
      const series = document.createElement("span");
      series.className = "comment-series";
      series.textContent = `Favorita: ${comment.series}`;
      metadata.append(series);
    }

    const timestamp = document.createElement("time");
    timestamp.dateTime = comment.createdAt;
    timestamp.textContent = formatCommentDate(comment.createdAt);
    metadata.append(timestamp);
    authorBlock.append(metadata);

    const deleteButton = document.createElement("button");
    deleteButton.className = "comment-delete";
    deleteButton.type = "button";
    deleteButton.dataset.commentId = comment.id;
    deleteButton.setAttribute("aria-label", `Apagar comentário de ${comment.name}`);
    deleteButton.textContent = "Apagar";
    header.append(authorBlock, deleteButton);

    const body = document.createElement("p");
    body.className = "comment-body";
    body.textContent = comment.text;
    article.append(header, body);
    commentList.append(article);
  });
}

function readComments() {
  const storedComments = window.localStorage.getItem(commentStorageKey);
  if (storedComments === null) return [];

  const parsedComments = JSON.parse(storedComments);
  if (!Array.isArray(parsedComments)) {
    throw new TypeError("O conteúdo salvo para comentários não é uma lista.");
  }

  const isValidComment = (comment) =>
    comment &&
    typeof comment.id === "string" &&
    typeof comment.name === "string" &&
    typeof comment.series === "string" &&
    typeof comment.text === "string" &&
    typeof comment.createdAt === "string" &&
    !Number.isNaN(new Date(comment.createdAt).getTime());

  if (!parsedComments.every(isValidComment)) {
    throw new TypeError("Um ou mais comentários salvos estão em formato inválido.");
  }

  return parsedComments.sort((first, second) =>
    new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  );
}

function saveComments(nextComments) {
  window.localStorage.setItem(commentStorageKey, JSON.stringify(nextComments));
  comments = nextComments;
  renderComments();
}

function disableCommentForm() {
  commentForm.querySelectorAll("input, select, textarea, button").forEach((control) => {
    control.disabled = true;
  });
}

function initializeComments() {
  shows.forEach((show) => {
    const option = document.createElement("option");
    option.value = show.title;
    option.textContent = `${String(show.rank).padStart(2, "0")} · ${show.title}`;
    commentSeriesInput.append(option);
  });

  try {
    comments = readComments();
    renderComments();
    commentStatus.textContent = comments.length
      ? `${comments.length} ${comments.length === 1 ? "comentário salvo" : "comentários salvos"} neste navegador.`
      : "Os comentários ficam salvos apenas neste navegador.";
  } catch (error) {
    console.error("Não foi possível carregar os comentários salvos.", error);
    commentStatus.textContent = "Não foi possível acessar os comentários salvos neste navegador. O formulário foi desativado para evitar perda de dados.";
    commentList.replaceChildren();
    disableCommentForm();
  }
}

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = commentNameInput.value.trim();
  const text = commentTextInput.value.trim();
  if (!name || !text) {
    commentStatus.textContent = "Preencha seu nome e escreva um comentário antes de enviar.";
    return;
  }
  if (name.length > 50 || text.length > 1000) {
    commentStatus.textContent = "O nome deve ter até 50 caracteres e o comentário até 1000.";
    return;
  }

  const newComment = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    name,
    series: commentSeriesInput.value,
    text,
    createdAt: new Date().toISOString()
  };

  try {
    saveComments([newComment, ...comments]);
    commentForm.reset();
    commentStatus.textContent = "Comentário enviado. Obrigado por participar, fã de Gotham!";
  } catch (error) {
    console.error("Não foi possível salvar o comentário neste navegador.", error);
    commentStatus.textContent = "Não foi possível salvar o comentário. Verifique o armazenamento do navegador e tente novamente.";
  }
});

commentList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const deleteButton = event.target.closest(".comment-delete");
  if (!deleteButton) return;

  const commentId = deleteButton.dataset.commentId;
  const nextComments = comments.filter((comment) => comment.id !== commentId);
  try {
    saveComments(nextComments);
    commentStatus.textContent = "Comentário apagado.";
  } catch (error) {
    console.error("Não foi possível apagar o comentário salvo.", error);
    commentStatus.textContent = "Não foi possível apagar o comentário. Verifique o armazenamento do navegador e tente novamente.";
  }
});

searchInput.addEventListener("input", renderShows);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activePeriod = button.dataset.period;
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderShows();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderShows();
initializeComments();
