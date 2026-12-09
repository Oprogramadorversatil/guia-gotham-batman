# Guia de Gotham — 10 vezes em que o Batman ganhou vida

Uma página estática e interativa que apresenta um ranking das **10 principais animações do Batman**. O projeto combina uma atmosfera visual inspirada em Gotham City, cards informativos, busca, filtros por período e uma área de comentários persistida no navegador.

O site publicado está disponível em:

**[https://oprogramadorversatil.github.io/guia-gotham-batman/](https://oprogramadorversatil.github.io/guia-gotham-batman/)**

## Funcionalidades implementadas

### Hero animado

- Entrada suave dos textos e elementos principais da página.
- Bat-Sinal em SVG com disco iluminado, nuvens, estrelas e animações em CSS.
- Projetor em SVG no primeiro plano e feixe de luz animado projetado sobre Gotham.
- Atmosfera noturna com silhuetas da cidade, gradientes e efeitos visuais.
- Respeito à preferência de movimento reduzido do sistema por meio de `prefers-reduced-motion`.

### Ranking interativo — Top 10

- Dez cards numerados de **01 a 10**.
- Imagens dedicadas a cada animação na pasta `imagens/`.
- Período de exibição de cada série.
- Selo/badge destacando uma característica especial de cada título.
- Links externos para páginas de referência da Wikipédia em toda área clicável do título e da seta dos cards.
- Animação de elevação, destaque da borda, brilho e zoom da imagem ao passar o cursor.

### Conteúdo detalhado

Cada animação possui:

- Resumo da série.
- Identidade visual e atmosfera.
- Destaques históricos e criativos.
- Nome do estúdio ou descrição editorial usada no metadado.

### Busca e filtros

- Campo de busca por título, ano, descrição, identidade visual e outros conteúdos dos cards.
- Contador atualizado do número de animações encontradas.
- Estado vazio quando nenhum resultado corresponde à pesquisa.
- Filtros por período:
  - **Todos**
  - **Clássicos**
  - **Modernos**
- Atalho de teclado `/` para abrir o campo de busca.

### Seção de comentários

- Formulário com nome, série favorita opcional e comentário.
- Validação de campos obrigatórios e limites de até 50 caracteres para o nome e 1000 caracteres para o comentário.
- Série favorita selecionada em uma lista criada a partir das animações do ranking.
- Persistência local com `localStorage`.
- Data e hora de envio exibidas em formato localizado.
- Comentários mostrados do mais recente para o mais antigo.
- Opção para apagar comentários individuais.
- Tratamento para dados inválidos ou indisponibilidade do armazenamento do navegador.
- Aviso claro de que os comentários ficam salvos apenas no navegador do visitante.

### Responsividade

- Layout adaptado para computadores e dispositivos móveis.
- Organização específica dos cards no breakpoint de 700 px.
- Campos de comentário empilhados em telas menores.
- Barra de filtros com rolagem horizontal.
- Ajustes no tamanho da tipografia, hero, imagens e rodapé.

## As 10 animações do ranking

1. **Batman: A Série Animada** — Visual noir, histórias maduras e uma das versões mais marcantes do Batman.
2. **Batman do Futuro** — Terry McGinnis assume o manto em uma Gotham futurista sob a orientação de Bruce Wayne.
3. **The New Batman Adventures** — Continuação do universo animado clássico com visual renovado e expansão da família do morcego.
4. **Batman: Os Bravos e Destemidos** — Batman em aventuras vibrantes e divertidas ao lado de heróis da DC.
5. **The Batman** — Releitura energética dos primeiros anos do herói e das versões de seus vilões.
6. **Batman: Cruzado Encapuzado** — Interpretação noir moderna com foco em investigação e mistério.
7. **Harley Quinn** — Comédia adulta e irreverente vista principalmente pelo ponto de vista de Harley.
8. **Liga da Justiça Sem Limites** — Batman mostra estratégia e preparo ao atuar ao lado da Liga da Justiça.
9. **Beware the Batman** — Série em CGI com Katana, Alfred e vilões menos conhecidos.
10. **Super Amigos** — Batman e Robin em aventuras clássicas e familiares exibidas para gerações de fãs.

## Tecnologias utilizadas

- **HTML5** para estrutura semântica, metadados, formulários e SVG.
- **CSS3** para:
  - animações com `@keyframes`;
  - Bat-Sinal, feixe de luz e atmosfera visual;
  - estados `:hover`;
  - grade responsiva e media queries;
  - tipografia, variáveis CSS e temas escuros.
- **JavaScript** para:
  - geração dinâmica dos cards;
  - busca e filtros;
  - manipulação do DOM;
  - atalhos de teclado;
  - validação e persistência de comentários;
  - uso de `localStorage`.
- **GitHub Pages** para publicação e hospedagem estática.
- **Google Fonts** para as famílias tipográficas Barlow Condensed e DM Sans.

## Estrutura do projeto

```text
guia-gotham-batman/
├── .github/
│   └── workflows/
│       └── static.yml
├── assets/
│   ├── gotham-1.svg
│   ├── gotham-2.svg
│   ├── gotham-3.svg
│   └── gotham-4.svg
├── imagens/
│   ├── batman-cruzado-encapuzado.jpeg
│   ├── batman-do-futuro.jpeg
│   ├── batman-os-bravos-e-destemidos.jpeg
│   ├── batman-serie-animada.jpeg
│   ├── beware-the-batman.jpeg
│   ├── harley-quinn.jpeg
│   ├── liga-da-justica-sem-limites.jpeg
│   ├── super-amigos.jpeg
│   ├── the-batman.jpeg
│   └── the-new-batman-adventures.jpeg
├── index.html
├── script.js
├── styles.css
└── README.md
```

### Arquivos principais

- `index.html`: estrutura da página, hero, ranking, formulário de comentários e conteúdo principal.
- `styles.css`: estilos, animações, tema visual, cartões e responsividade.
- `script.js`: dados das animações, renderização dinâmica, busca, filtros e comentários.
- `imagens/`: imagens JPEG exibidas nos cards e como fundo visual da página.
- `assets/`: recursos gráficos SVG adicionais usados pelo projeto.
- `.github/workflows/static.yml`: configuração de deploy automático das páginas.

## Como executar localmente

Não é necessário instalar dependências ou executar um processo de compilação.

### Abrir diretamente no navegador

1. Baixe ou clone o repositório.
2. Entre na pasta do projeto.
3. Abra o arquivo `index.html` no navegador.

### Usar Live Server no VS Code

1. Abra a pasta do projeto no Visual Studio Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

Como o projeto usa arquivos locais e JavaScript puro, o Live Server fornece uma forma simples de visualizar alterações e recarregar a página durante o desenvolvimento.

## Deploy no GitHub Pages

A publicação está configurada no workflow `.github/workflows/static.yml`.

- O deploy é iniciado por pushes na branch `main`.
- Também pode ser iniciado manualmente pela aba **Actions** do GitHub.
- O workflow faz o checkout do conteúdo, configura o GitHub Pages e envia o repositório como artefato.
- A URL publicada é:

**[https://oprogramadorversatil.github.io/guia-gotham-batman/](https://oprogramadorversatil.github.io/guia-gotham-batman/)**

## Autor

Projeto desenvolvido por **Oprogramadorversatil**.

- [Perfil no GitHub](https://github.com/Oprogramadorversatil)
