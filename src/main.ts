import './style.css';
import { VoxelWorld, type Dimension } from './world';

function icon(name: string, className = 'icon') {
  return `<svg class="${className}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#icon-${name}"></use></svg>`;
}

function cube(x: number, y: number, size: number, colors: [string, string, string], className = '') {
  const height = size * 0.5;
  const depth = size * 0.72;
  return `<g transform="translate(${x} ${y})" class="${className}">
    <polygon points="${-size},0 0,${height} 0,${height + depth} ${-size},${depth}" fill="${colors[1]}"/>
    <polygon points="0,${height} ${size},0 ${size},${depth} 0,${height + depth}" fill="${colors[2]}"/>
    <polygon points="0,${-height} ${size},0 0,${height} ${-size},0" fill="${colors[0]}"/>
  </g>`;
}

const stackVisual = `<svg class="stack-visual" viewBox="0 0 560 330" aria-hidden="true">
  <defs>
    <linearGradient id="stack-glow" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#c6ff72" stop-opacity=".32"/>
      <stop offset="1" stop-color="#c6ff72" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <ellipse cx="292" cy="272" rx="190" ry="34" fill="url(#stack-glow)"/>
  ${cube(280, 220, 62, ['#b7ed6a', '#66883e', '#3d5a2e'], 'stack-cube cube-one')}
  ${cube(208, 220, 62, ['#9fca5c', '#587637', '#354c2a'], 'stack-cube cube-two')}
  ${cube(352, 220, 62, ['#c5f47a', '#729444', '#465f31'], 'stack-cube cube-three')}
  ${cube(244, 145, 62, ['#d2fa88', '#78984a', '#4a6332'], 'stack-cube cube-four')}
  ${cube(318, 92, 48, ['#e1ffab', '#8aa653', '#536c38'], 'stack-cube cube-five')}
  <path d="M92 262H470" stroke="#c6ff72" stroke-opacity=".18" stroke-dasharray="4 8"/>
</svg>`;

const dimensions: Record<Dimension, {
  number: string;
  coordinate: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  fact: string;
}> = {
  overworld: {
    number: '01',
    coordinate: 'DIMENSION 0 / OVERWORLD',
    eyebrow: 'LE MONDE ORIGINEL',
    title: "L'OVERWORLD",
    description: "Des forêts infinies aux océans profonds, chaque horizon cache une nouvelle ressource, un village ou un sommet à conquérir. C’est ici que ton histoire commence.",
    tags: ['Forêts', 'Océans', 'Villages'],
    fact: 'Un monde généré différemment à chaque nouvelle partie.',
  },
  nether: {
    number: '02',
    coordinate: 'DIMENSION −1 / NETHER',
    eyebrow: "L'UNIVERS PARALLÈLE",
    title: 'LE NETHER',
    description: "Plonge dans un monde de lave, de forteresses et de créatures hostiles. Dangereux, lumineux et imprévisible, le Nether récompense les explorateurs les plus audacieux.",
    tags: ['Lave', 'Forteresses', 'Piglins'],
    fact: 'Un bloc parcouru ici équivaut à huit blocs dans l’Overworld.',
  },
  end: {
    number: '03',
    coordinate: 'DIMENSION 1 / END',
    eyebrow: 'LA DERNIÈRE FRONTIÈRE',
    title: "L'END",
    description: "Au milieu d’un vide étoilé, des îles mystérieuses flottent sans fin. Affronte l’Ender Dragon, puis continues ton voyage vers les cités de l’End.",
    tags: ['Dragon', 'Endermen', 'Cités'],
    fact: 'La fin du jeu n’est jamais la fin de ton aventure.',
  },
};

document.documentElement.classList.add('js');

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip-link" href="#main">Aller au contenu</a>
  <svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="icon-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></symbol>
    <symbol id="icon-arrow-right" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>
    <symbol id="icon-arrow-up" viewBox="0 0 24 24"><path d="m6 10 6-6 6 6M12 4v16"/></symbol>
    <symbol id="icon-play" viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z" fill="currentColor" stroke="none"/></symbol>
    <symbol id="icon-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="icon-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="icon-cube" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8M12 13v9"/></symbol>
    <symbol id="icon-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1"/></symbol>
    <symbol id="icon-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></symbol>
    <symbol id="icon-heart" viewBox="0 0 24 24"><path d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.6Z"/></symbol>
    <symbol id="icon-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></symbol>
    <symbol id="icon-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
    <symbol id="icon-chevron" viewBox="0 0 24 24"><path d="m7 9 5 5 5-5"/></symbol>
  </svg>

  <div class="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar"></span></div>

  <header class="site-header" id="site-header">
    <a class="brand" href="#top" aria-label="Minecraft, retour à l’accueil">
      <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="m20 3 16 9-16 9L4 12 20 3Z" fill="currentColor"/>
        <path d="M4 12v17l16 9V21L4 12Z" fill="currentColor" opacity=".62"/>
        <path d="M36 12v17l-16 9V21l16-9Z" fill="currentColor" opacity=".38"/>
      </svg>
      <span class="brand-type">MINECRAFT<small>FAN EXPERIENCE</small></span>
    </a>
    <nav class="desktop-nav" aria-label="Navigation principale">
      <a href="#aventure">L’aventure</a>
      <a href="#mondes">Les mondes</a>
      <a href="#modes">Modes de jeu</a>
    </nav>
    <a class="button button-small nav-cta" href="#jouer">JOUER MAINTENANT ${icon('arrow-up-right')}</a>
    <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Ouvrir le menu">
      ${icon('menu')}
    </button>
  </header>

  <div class="mobile-menu" id="mobile-menu" hidden>
    <nav aria-label="Navigation mobile">
      <a href="#aventure"><span>01</span> L’aventure ${icon('arrow-up-right')}</a>
      <a href="#mondes"><span>02</span> Les mondes ${icon('arrow-up-right')}</a>
      <a href="#modes"><span>03</span> Modes de jeu ${icon('arrow-up-right')}</a>
      <a href="#jouer"><span>04</span> Jouer maintenant ${icon('arrow-up-right')}</a>
    </nav>
    <p>TON MONDE. TES RÈGLES.</p>
  </div>

  <main id="main">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-layout shell">
        <div class="hero-copy">
          <p class="eyebrow hero-eyebrow reveal"><span class="status-dot"></span> BIENVENUE DANS UN MONDE SANS LIMITES</p>
          <h1 id="hero-title" class="reveal" style="--delay: 80ms">
            <span class="hero-game">MINECRAFT</span>
            <span class="hero-tagline">TON MONDE. <em>TES RÈGLES.</em></span>
          </h1>
          <p class="hero-description reveal" style="--delay: 160ms">Construis l’impossible, explore des mondes infinis et écris ta propre histoire. Ici, chaque bloc est une nouvelle possibilité.</p>
          <div class="hero-actions reveal" style="--delay: 240ms">
            <a class="button button-primary" href="#mondes">EXPLORER LES MONDES ${icon('arrow-right')}</a>
            <a class="play-link" href="https://www.youtube.com/@Minecraft" target="_blank" rel="noreferrer">
              <span class="play-icon">${icon('play')}</span>
              <span>VOIR LA BANDE-ANNONCE<small>Sur la chaîne officielle</small></span>
            </a>
          </div>
          <div class="platform-list reveal" style="--delay: 320ms" aria-label="Plateformes disponibles">
            <span>DISPONIBLE SUR</span><strong>PC</strong><i></i><strong>CONSOLE</strong><i></i><strong>MOBILE</strong>
          </div>
        </div>

        <div class="hero-visual reveal" style="--delay: 180ms">
          <div class="visual-ring ring-one" aria-hidden="true"></div>
          <div class="visual-ring ring-two" aria-hidden="true"></div>
          <span class="visual-coordinate coordinate-top" aria-hidden="true">X 128 / Y 064 / Z −256</span>
          <canvas id="hero-world" class="world-canvas" role="img" aria-label="Île voxel animée avec une maison, des arbres et un point d’eau">Une île voxel générée en 3D.</canvas>
          <div class="scene-tag scene-tag-build" aria-hidden="true">${icon('cube')}<span>CONSTRUIRE<small>Bloc après bloc</small></span></div>
          <div class="scene-tag scene-tag-explore" aria-hidden="true">${icon('compass')}<span>EXPLORER<small>Sans jamais s’arrêter</small></span></div>
          <span class="visual-coordinate coordinate-bottom" aria-hidden="true">BIOME : PLAINES · 18:42</span>
        </div>
      </div>

      <div class="hero-bottom shell reveal" style="--delay: 400ms">
        <div class="hero-stat"><strong><span data-count="300">300</span><sup>M+</sup></strong><small>EXEMPLAIRES VENDUS</small></div>
        <div class="hero-stat"><strong>2009</strong><small>L’AVENTURE A COMMENCÉ</small></div>
        <div class="hero-stat"><strong>∞</strong><small>POSSIBILITÉS</small></div>
        <a class="scroll-cue" href="#aventure"><span>DÉCOUVRIR</span>${icon('chevron')}</a>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <span>EXPLORER</span><i>✦</i><span>CONSTRUIRE</span><i>✦</i><span>SURVIVRE</span><i>✦</i><span>CRÉER</span><i>✦</i><span>RECOMMENCER</span><i>✦</i>
        <span>EXPLORER</span><i>✦</i><span>CONSTRUIRE</span><i>✦</i><span>SURVIVRE</span><i>✦</i><span>CRÉER</span><i>✦</i><span>RECOMMENCER</span><i>✦</i>
      </div>
    </div>

    <section class="section adventure shell" id="aventure" aria-labelledby="adventure-title">
      <div class="section-heading">
        <div class="section-label reveal"><span>01</span> L’AVENTURE</div>
        <h2 id="adventure-title" class="reveal">BIEN PLUS<br>QU’UN <em>JEU.</em></h2>
        <p class="section-intro reveal">Un bac à sable grandeur nature où ta curiosité est le seul mode d’emploi. Construis, survis, invente — et recommence autrement.</p>
      </div>

      <div class="bento-grid">
        <article class="feature-card feature-build glow-card reveal">
          <div class="feature-top"><span class="feature-icon">${icon('cube')}</span><span class="feature-index">01 / CRÉATION</span></div>
          <div class="feature-copy"><h3>L’IMAGINATION<br>POUR SEULE LIMITE.</h3><p>Une cabane, une ville ou une machine gigantesque. Assemble chaque bloc et donne forme à ce que les autres n’imaginent même pas.</p></div>
          ${stackVisual}
        </article>

        <article class="feature-card feature-live glow-card reveal" style="--delay: 100ms">
          <div class="feature-top"><span class="feature-icon">${icon('globe')}</span><span class="feature-index">02 / EXPLORATION</span></div>
          <div class="feature-copy"><h3>UN MONDE<br>TOUJOURS VIVANT.</h3><p>Jour, nuit, saisons et créatures : chaque biome possède son propre rythme.</p></div>
          <div class="orbit-system" aria-hidden="true">
            <span class="star star-one">✦</span><span class="star star-two">✦</span><span class="star star-three">·</span>
            <div class="orbit-line"></div><div class="planet"><span></span></div><div class="moon"></div>
          </div>
        </article>

        <article class="feature-card feature-together glow-card reveal">
          <div class="feature-top"><span class="feature-icon">${icon('users')}</span><span class="feature-index">03 / MULTIJOUEUR</span></div>
          <div class="feature-copy"><h3>SEUL, C’EST BIEN.<br>ENSEMBLE, C’EST MIEUX.</h3><p>Rejoins tes amis sur un serveur et bâtissez des souvenirs qui dépassent largement l’écran.</p></div>
          <div class="player-cluster" aria-hidden="true">
            <div class="player-line"></div>
            <span class="player player-one"><i></i><small>TOI</small></span>
            <span class="player player-two"><i></i><small>ALEX</small></span>
            <span class="player player-three"><i></i><small>STEVE</small></span>
            <span class="player player-more"><b>+</b><small>TOI ?</small></span>
          </div>
        </article>

        <article class="feature-card feature-infinite glow-card reveal" style="--delay: 100ms">
          <div class="feature-top"><span class="feature-icon">${icon('compass')}</span><span class="feature-index">04 / PROCÉDURAL</span></div>
          <div class="feature-copy"><h3>JAMAIS DEUX FOIS<br>LE MÊME MONDE.</h3><p>Montagnes, cavernes et biomes se génèrent autour de toi. Le prochain endroit extraordinaire est toujours au-delà de l’horizon.</p></div>
          <svg class="terrain-lines" viewBox="0 0 600 190" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 160 70 112 118 138 196 48 252 104 318 72 392 142 470 62 600 138"/>
            <path d="M0 178 84 138 142 158 210 86 272 128 340 102 410 164 488 102 600 158"/>
            <path d="M0 130 58 96 122 112 196 28 260 82 318 52 392 118 470 38 600 112"/>
          </svg>
        </article>
      </div>
    </section>

    <section class="section dimensions" id="mondes" aria-labelledby="dimensions-title" data-active-dimension="overworld">
      <div class="shell">
        <div class="section-heading dimensions-heading">
          <div class="section-label reveal"><span>02</span> LES MONDES</div>
          <h2 id="dimensions-title" class="reveal">TROIS MONDES.<br><em>ZÉRO ROUTINE.</em></h2>
          <p class="section-intro reveal">Change de dimension, change complètement de règles. Sélectionne un monde pour commencer l’exploration.</p>
        </div>

        <div class="dimension-explorer reveal">
          <div class="dimension-tabs" role="tablist" aria-label="Choisir une dimension" aria-orientation="vertical">
            <button class="dimension-tab is-active" id="tab-overworld" type="button" role="tab" aria-selected="true" aria-controls="dimension-panel" tabindex="0" data-dimension="overworld">
              <span class="tab-number">01</span><span class="tab-name">OVERWORLD<small>Le monde originel</small></span>${icon('arrow-up-right')}
            </button>
            <button class="dimension-tab" id="tab-nether" type="button" role="tab" aria-selected="false" aria-controls="dimension-panel" tabindex="-1" data-dimension="nether">
              <span class="tab-number">02</span><span class="tab-name">NETHER<small>L’univers parallèle</small></span>${icon('arrow-up-right')}
            </button>
            <button class="dimension-tab" id="tab-end" type="button" role="tab" aria-selected="false" aria-controls="dimension-panel" tabindex="-1" data-dimension="end">
              <span class="tab-number">03</span><span class="tab-name">L’END<small>La dernière frontière</small></span>${icon('arrow-up-right')}
            </button>
            <p class="tab-hint">UTILISE LES FLÈCHES<br>POUR NAVIGUER</p>
          </div>

          <article class="dimension-panel" id="dimension-panel" role="tabpanel" aria-labelledby="tab-overworld" tabindex="0">
            <div class="dimension-canvas-wrap">
              <div class="dimension-grid" aria-hidden="true"></div>
              <canvas id="dimension-world" class="world-canvas" role="img" aria-label="Paysage voxel de l’Overworld">Paysage voxel interactif.</canvas>
              <span class="dimension-coordinate" id="dimension-coordinate" aria-hidden="true">DIMENSION 0 / OVERWORLD</span>
            </div>
            <div class="dimension-content">
              <div class="dimension-title-row"><span id="dimension-number">01</span><p id="dimension-eyebrow">LE MONDE ORIGINEL</p></div>
              <h3 id="dimension-name">L’OVERWORLD</h3>
              <p class="dimension-description" id="dimension-description">Des forêts infinies aux océans profonds, chaque horizon cache une nouvelle ressource, un village ou un sommet à conquérir. C’est ici que ton histoire commence.</p>
              <div class="dimension-meta"><ul id="dimension-tags"><li>Forêts</li><li>Océans</li><li>Villages</li></ul><p id="dimension-fact">Un monde généré différemment à chaque nouvelle partie.</p></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section modes shell" id="modes" aria-labelledby="modes-title">
      <div class="section-heading modes-heading">
        <div class="section-label reveal"><span>03</span> MODES DE JEU</div>
        <h2 id="modes-title" class="reveal">CHOISIS TA<br><em>FAÇON DE JOUER.</em></h2>
        <p class="section-intro reveal">Pas de bonne ou de mauvaise aventure. Seulement celle qui te ressemble.</p>
      </div>

      <div class="mode-grid">
        <article class="mode-card mode-survival glow-card reveal">
          <div class="mode-visual"><span class="mode-big-icon">${icon('heart')}</span><span class="mode-number">01</span><div class="health-bar" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
          <div class="mode-content"><p>POUR LES AVENTURIERS</p><h3>SURVIE</h3><span class="mode-description">Récolte, fabrique, construis ton abri et affronte la nuit. Chaque ressource compte, chaque décision aussi.</span><ul><li>${icon('check')} Gestion des ressources</li><li>${icon('check')} Craft et exploration</li></ul></div>
        </article>
        <article class="mode-card mode-creative glow-card reveal" style="--delay: 100ms">
          <div class="mode-visual"><span class="mode-big-icon">${icon('cube')}</span><span class="mode-number">02</span><div class="creative-blocks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>
          <div class="mode-content"><p>POUR LES BÂTISSEURS</p><h3>CRÉATIF</h3><span class="mode-description">Ressources infinies, vol libre et aucune limite. Ton imagination devient le seul outil dont tu as besoin.</span><ul><li>${icon('check')} Blocs à l’infini</li><li>${icon('check')} Construction libre</li></ul></div>
        </article>
        <article class="mode-card mode-adventure glow-card reveal" style="--delay: 200ms">
          <div class="mode-visual"><span class="mode-big-icon">${icon('compass')}</span><span class="mode-number">03</span><div class="adventure-route" aria-hidden="true"><i></i><i></i><i></i><span></span></div></div>
          <div class="mode-content"><p>POUR LES EXPLORATEURS</p><h3>AVENTURE</h3><span class="mode-description">Découvre des cartes conçues par la communauté et vis des histoires pensées pour être jouées à plusieurs.</span><ul><li>${icon('check')} Cartes personnalisées</li><li>${icon('check')} Défis communautaires</li></ul></div>
        </article>
      </div>
    </section>

    <section class="final-cta" id="jouer" aria-labelledby="cta-title">
      <div class="cta-grid" aria-hidden="true"></div>
      <div class="cta-cube cta-cube-one" aria-hidden="true"></div>
      <div class="cta-cube cta-cube-two" aria-hidden="true"></div>
      <div class="shell final-cta-inner reveal">
        <p class="eyebrow"><span class="status-dot"></span> LA PROCHAINE AVENTURE COMMENCE ICI</p>
        <h2 id="cta-title">ET SI TON MONDE<br>COMMENAIT <em>MAINTENANT ?</em></h2>
        <p>Un bloc. Une idée. Un monde entier à inventer.</p>
        <a class="button button-primary button-large" href="https://www.minecraft.net/fr-fr/store" target="_blank" rel="noreferrer">OBTENIR MINECRAFT ${icon('arrow-up-right')}</a>
        <small>Site de présentation indépendant · Lien vers le site officiel</small>
      </div>
    </section>
  </main>

  <footer class="site-footer shell">
    <a class="brand" href="#top" aria-label="Retour en haut">
      <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><path d="m20 3 16 9-16 9L4 12 20 3Z" fill="currentColor"/><path d="M4 12v17l16 9V21L4 12Z" fill="currentColor" opacity=".62"/><path d="M36 12v17l-16 9V21l16-9Z" fill="currentColor" opacity=".38"/></svg>
      <span class="brand-type">MINECRAFT<small>FAN EXPERIENCE</small></span>
    </a>
    <p>Site non officiel créé par un fan.<br>Minecraft est une marque de Mojang Synergies AB.</p>
    <div class="footer-links"><a href="https://www.minecraft.net/fr-fr" target="_blank" rel="noreferrer">Site officiel ${icon('arrow-up-right')}</a><span>© <span id="current-year"></span> — FAIT DE BLOCS & D’IDÉES</span></div>
  </footer>

  <button class="back-to-top" id="back-to-top" type="button" aria-label="Retour en haut">${icon('arrow-up')}</button>
`;

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Élément introuvable : ${selector}`);
  return element;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = getElement<HTMLElement>('#site-header');
const progressBar = getElement<HTMLElement>('#scroll-progress-bar');
const backToTop = getElement<HTMLButtonElement>('#back-to-top');
const menuButton = getElement<HTMLButtonElement>('#menu-toggle');
const mobileMenu = getElement<HTMLElement>('#mobile-menu');

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('is-scrolled', scrollTop > 24);
  backToTop.classList.toggle('is-visible', scrollTop > window.innerHeight * 0.8);
  progressBar.style.transform = `scaleX(${scrollRange > 0 ? scrollTop / scrollRange : 0})`;
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

function setMenu(open: boolean) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  menuButton.querySelector('use')?.setAttribute('href', open ? '#icon-close' : '#icon-menu');
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 800) setMenu(false);
});

const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
if (reducedMotion) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealElements.forEach((element) => revealObserver.observe(element));
}

const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const animateCounter = (element: HTMLElement) => {
  const target = Number(element.dataset.count ?? 0);
  if (reducedMotion) {
    element.textContent = String(target);
    return;
  }
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target as HTMLElement);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll<HTMLElement>('.glow-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  });
});

let dimensionWorld: VoxelWorld | undefined;
try {
  new VoxelWorld(getElement<HTMLCanvasElement>('#hero-world'));
  dimensionWorld = new VoxelWorld(getElement<HTMLCanvasElement>('#dimension-world'), 'overworld', false);
} catch {
  document.documentElement.classList.add('no-canvas');
}

const dimensionSection = getElement<HTMLElement>('#mondes');
const dimensionPanel = getElement<HTMLElement>('#dimension-panel');
const dimensionTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.dimension-tab'));

function selectDimension(dimension: Dimension, moveFocus = false) {
  const content = dimensions[dimension];
  dimensionTabs.forEach((tab) => {
    const selected = tab.dataset.dimension === dimension;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && moveFocus) tab.focus();
  });
  dimensionSection.dataset.activeDimension = dimension;
  dimensionPanel.setAttribute('aria-labelledby', `tab-${dimension}`);
  getElement<HTMLElement>('#dimension-number').textContent = content.number;
  getElement<HTMLElement>('#dimension-eyebrow').textContent = content.eyebrow;
  getElement<HTMLElement>('#dimension-name').textContent = content.title;
  getElement<HTMLElement>('#dimension-description').textContent = content.description;
  getElement<HTMLElement>('#dimension-fact').textContent = content.fact;
  getElement<HTMLElement>('#dimension-coordinate').textContent = content.coordinate;
  const canvas = getElement<HTMLCanvasElement>('#dimension-world');
  canvas.setAttribute('aria-label', `Paysage voxel de ${content.title}`);
  const tags = getElement<HTMLUListElement>('#dimension-tags');
  tags.replaceChildren(...content.tags.map((tag) => {
    const item = document.createElement('li');
    item.textContent = tag;
    return item;
  }));
  dimensionWorld?.setDimension(dimension);
  if (!reducedMotion) {
    dimensionPanel.animate(
      [{ opacity: 0.55, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
  }
}

dimensionTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDimension(tab.dataset.dimension as Dimension));
  tab.addEventListener('keydown', (event) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % dimensionTabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + dimensionTabs.length) % dimensionTabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = dimensionTabs.length - 1;
    else return;
    event.preventDefault();
    selectDimension(dimensionTabs[nextIndex].dataset.dimension as Dimension, true);
  });
});

getElement<HTMLElement>('#current-year').textContent = String(new Date().getFullYear());
