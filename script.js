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
    description: "Visual inspirado no noir, histórias maduras e uma Gotham inesquecível. Um marco que apresentou ao público uma das versões mais queridas do Batman."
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
    description: "Décadas à frente, o jovem Terry McGinnis assume o manto sob a orientação de um Bruce Wayne mais velho. Ficção científica com coração."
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
    description: "Uma nova fase para a equipe de Gotham, com traços renovados, novos aliados e aventuras que expandem o universo da série original."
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
    description: "Uma celebração colorida da história dos quadrinhos, com Batman formando dupla com heróis de todo o universo DC."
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
    description: "Uma abordagem estilizada dos primeiros anos do herói, com confrontos dinâmicos e versões marcantes dos vilões de Gotham."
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
    description: "Uma nova interpretação com atmosfera de época, investigação policial e foco nas raízes detetivescas do Cavaleiro das Trevas."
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
    description: "Comédia irreverente que acompanha Harley e sua turma — com Batman e os habitantes de Gotham em participações nada convencionais."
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
    description: "O estrategista de Gotham brilha entre heróis e ameaças cósmicas, em histórias que ampliam o universo animado da DC."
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
    description: "Uma aventura em computação gráfica que coloca Alfred e Katana ao lado de um Batman em início de carreira contra inimigos menos conhecidos."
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
    description: "Uma porta de entrada para gerações de fãs, com Batman e Robin integrando a equipe de heróis em aventuras clássicas para toda a família."
  }
];

const list = document.querySelector("#show-list");
const searchInput = document.querySelector("#search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const count = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let activePeriod = "todos";

function renderShows() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const filteredShows = shows.filter((show) => {
    const matchesPeriod = activePeriod === "todos" || show.period === activePeriod;
    const searchableText = `${show.title} ${show.year} ${show.studio} ${show.tag} ${show.description}`.toLocaleLowerCase("pt-BR");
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
      <p class="show-description">${show.description}</p>
      <span class="tag">${show.tag}</span>
      <a class="card-arrow" href="${show.url}" target="_blank" rel="noopener noreferrer" aria-label="Saiba mais sobre ${show.title} (abre em nova aba)">↗</a>
    </article>
  `).join("");

  count.textContent = `${filteredShows.length} ${filteredShows.length === 1 ? "animação encontrada" : "animações encontradas"}`;
  emptyState.hidden = filteredShows.length > 0;
}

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
