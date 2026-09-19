const sharedHeader = document.querySelector('[data-shared-header]');
if (sharedHeader) {
  const root = sharedHeader.dataset.root || '';
  sharedHeader.className = 'site-header';
  sharedHeader.innerHTML = `<a class="brand" href="${root}" aria-label="Escola Karen Abecia — início"><img class="brand-logo" src="https://raw.githubusercontent.com/karenabecia/sites.karenabecia/main/imagens/logo-claro/escola.png" alt="Escola Karen Abecia"></a><nav id="menu" aria-label="Navegação principal"><div class="trainings-menu"><a class="trainings-trigger" href="${root}treinamentos/">Treinamentos ↓</a><div class="training-dropdown"><a href="${root}dashway/"><i>▦</i><span><b>DashWay 4.0</b><small>Dashboards profissionais</small></span></a><a href="${root}onpower/"><i>◉</i><span><b>OnPower 2.0</b><small>Power BI na prática</small></span></a><a href="${root}ia-com-dados/"><i>✦</i><span><b>I.A. com Dados</b><small>I.A. aplicada ao trabalho</small></span></a><a href="${root}excel-scout/"><i>▤</i><span><b>Excel Scout</b><small>Segurança no Excel</small></span></a><a href="${root}excel-target/"><i>◎</i><span><b>Excel Target</b><small>Desafios reais no Excel</small></span></a><a href="${root}excel-money/"><i>●</i><span><b>Excel Money</b><small>Análise financeira</small></span></a><a href="${root}scout-for-sheets/"><i>▦</i><span><b>Scout for Sheets</b><small>Google Sheets produtivo</small></span></a><a href="${root}dashbusiness/"><i>↗</i><span><b>DashBusiness</b><small>Indicadores e estratégia</small></span></a><a href="${root}multiplicador-efeito-uau/"><i>★</i><span><b>Multiplicador Efeito UAU</b><small>Ensino claro e aplicável</small></span></a><a href="${root}graficos-nota-11/"><i>▥</i><span><b>Gráficos Nota 11</b><small>Visualização com clareza</small></span></a><a href="${root}conexao-power-query/"><i>⌁</i><span><b>Conexão Power Query</b><small>Tratamento e automação</small></span></a><a href="${root}office-365-explorer/"><i>◆</i><span><b>Office 365 Explorer</b><small>Ferramentas conectadas</small></span></a><a href="${root}ppt-efeito-uau/"><i>▶</i><span><b>PPT Efeito UAU</b><small>Apresentações marcantes</small></span></a><a href="${root}implementacao-claude/"><i>✣</i><span><b>Implementação de Claude</b><small>I.A. na sua rotina</small></span></a><a class="all-trainings" href="${root}treinamentos/"><b>Ver todos os treinamentos →</b></a></div></div><a href="${root}dasheagles/">Mentoria DashEagles</a><a href="${root}incompany/">Para empresas</a><a href="https://wa.me/5511958152954?text=Olá%2C%20vim%20pelo%20site%20da%20Escola%20Karen%20Abecia%20e%20gostaria%20de%20conversar." target="_blank" rel="noopener">Fale conosco</a></nav>`;
}

const toggle = document.querySelector('.menu-toggle');
const sharedFooter = document.querySelector('[data-shared-footer]');
if (sharedFooter) {
  const root = sharedFooter.dataset.root || '';
  sharedFooter.innerHTML = `<div class="footer-inner"><div class="footer-brand"><div class="brand"><img class="brand-logo" src="https://raw.githubusercontent.com/karenabecia/sites.karenabecia/main/imagens/logo-escuro/escola.png" alt="Escola Karen Abecia"></div><p>Excel, Power BI, Inteligência Artificial e análise de dados com foco em Modelagem, Análise e Design.</p></div><div><h2>Soluções</h2><a href="${root}treinamentos/">Treinamentos</a><a href="${root}dasheagles/">Mentoria DashEagles</a><a href="${root}incompany/">Para empresas</a><a href="${root}consultoria/">Consultoria</a></div><div class="footer-social"><h2>Conteúdo</h2><a href="https://www.youtube.com/@KarenAbecia" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/youtube/FF0000" alt="" loading="lazy" decoding="async">YouTube</a><a href="https://www.instagram.com/karenabecia/" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/instagram/E4405F" alt="" loading="lazy" decoding="async">Instagram</a><a href="https://www.linkedin.com/in/karenabecia/" target="_blank" rel="noopener"><span class="footer-linkedin-icon" aria-hidden="true">in</span>LinkedIn</a></div><div><h2>Fale conosco</h2><a href="https://wa.me/5511958152954?text=Olá%2C%20vim%20pelo%20site%20da%20Escola%20Karen%20Abecia%20e%20gostaria%20de%20conversar." target="_blank" rel="noopener">WhatsApp</a><a href="mailto:suporte@t2t.com.br">suporte@t2t.com.br</a><a class="trusted-numbers-link" href="${root}numeros-confiaveis/"><span aria-hidden="true">✓</span>Números confiáveis</a></div></div><div class="copyright"><span>© Todos os direitos reservados para Escola Karen Abecia — ${new Date().getFullYear()}</span><span class="footer-legal"><a href="${root}privacidade/">Privacidade</a><a href="${root}termos/">Termos de uso</a><a href="${root}cookies/">Cookies</a></span></div>`;
}
const menu = document.querySelector('#menu');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('open', !open);
});
menu?.addEventListener('click', e => { if (e.target.matches('a')) { menu.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false'); } });
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const slides = [...document.querySelectorAll('.dashboard-slide')];
const dots = [...document.querySelectorAll('.carousel-dots button')];
let slideIndex = 0;
const showSlide = index => {
  slideIndex = index;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
};
dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => showSlide((slideIndex + 1) % slides.length), 5000);
}

const whatsapp = document.createElement('a');
whatsapp.className = 'whatsapp-float';
whatsapp.href = 'https://wa.me/5511958152954?text=Olá%2C%20vim%20pelo%20site%20da%20Escola%20Karen%20Abecia%20e%20gostaria%20de%20conversar.';
whatsapp.target = '_blank';
whatsapp.rel = 'noopener';
whatsapp.setAttribute('aria-label', 'Iniciar conversa pelo WhatsApp');
whatsapp.innerHTML = '<span>Iniciar uma conversa</span><img src="https://cdn.simpleicons.org/whatsapp/FFFFFF" alt="">';
document.body.appendChild(whatsapp);

const studentTestimonials = [
  { name: 'Aline Zanetti', summary: 'Trocou o PowerPoint por um Dashboard e saiu da reunião de diretoria com uma promoção.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/aline_zanetti_pronto.mp4' },
  { name: 'Hellen Fink de Bomfim', summary: 'Vendeu o primeiro Dashboard por R$ 1.000 em menos de 20 dias de curso.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/hellen_pronto.mp4' },
  { name: 'Josiclei Silva', summary: 'Vendeu um Dashboard de frota para mais de 50 empresas.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/josiclei_pronto.mp4' },
  { name: 'Michele Souza de Gois', summary: 'Depois do DashWay, conquistou uma proposta com o dobro do salário.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/michele_pronto.mp4' },
  { name: 'Roberto Lino', summary: 'De analista a gerente em dois anos depois de automatizar a rotina.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/lino_pronto.mp4' },
  { name: 'Sandra Crisioly', summary: 'O diretor cancelou o sistema antigo para usar somente os Dashboards dela.', video: 'https://github.com/karenabecia/sites.karenabecia/raw/refs/heads/main/imagens/dashboards/sandra_pronto.mp4' }
];
document.querySelectorAll('.video-track').forEach(track => {
  track.innerHTML = studentTestimonials.map(testimonial => `
    <article>
      <video class="student-testimonial-video" controls preload="metadata" playsinline aria-label="Depoimento de ${testimonial.name}">
        <source src="${testimonial.video}" type="video/mp4">
        Seu navegador não consegue reproduzir este vídeo.
      </video>
      <h4>${testimonial.name}</h4>
      <p>${testimonial.summary}</p>
    </article>
  `).join('');
});

const videoTrack = document.querySelector('.video-track');
const videoCards = [...document.querySelectorAll('.video-track article')];
const videoPrev = document.querySelector('.video-prev');
const videoNext = document.querySelector('.video-next');
let videoPage = 0;
const visibleVideos = () => window.innerWidth <= 620 ? 1 : window.innerWidth <= 900 ? 2 : 3;
const moveVideos = () => {
  if (!videoTrack || !videoCards.length) return;
  const visible = visibleVideos();
  const maxPage = Math.max(0, videoCards.length - visible);
  videoPage = Math.min(videoPage, maxPage);
  const cardStep = videoCards[0].getBoundingClientRect().width + 18;
  videoTrack.style.transform = `translateX(-${videoPage * cardStep}px)`;
};
videoNext?.addEventListener('click', () => { const positions = videoCards.length - visibleVideos() + 1; videoPage = (videoPage + 1) % positions; moveVideos(); });
videoPrev?.addEventListener('click', () => { const positions = videoCards.length - visibleVideos() + 1; videoPage = (videoPage - 1 + positions) % positions; moveVideos(); });
window.addEventListener('resize', moveVideos);

const videoHeading = document.querySelector('.student-videos .video-heading');
if (videoHeading) {
  const fameLink = document.createElement('a');
  fameLink.className = 'fame-button';
  fameLink.href = 'https://sites.karenabecia.com.br/uau-fama/';
  fameLink.target = '_blank';
  fameLink.rel = 'noopener';
  fameLink.innerHTML = '<span aria-hidden="true">★</span> Conheça o UAU da Fama';
  const videoViewport = document.querySelector('.student-videos .video-viewport');
  (videoViewport || videoHeading).insertAdjacentElement('afterend', fameLink);
}

const socialCards = [...document.querySelectorAll('.social-channel-grid .social-channel')];
let socialCardIndex = 0;
let socialCardTimer;
const positionSocialCards = () => {
  socialCards.forEach((card, index) => {
    const offset = (index - socialCardIndex + socialCards.length) % socialCards.length;
    const position = offset === 0 ? 'active' : offset === 1 ? 'right' : offset === 2 ? 'back' : 'left';
    card.dataset.stackPosition = position;
    card.setAttribute('aria-current', position === 'active' ? 'true' : 'false');
  });
};
const startSocialCardTimer = () => {
  if (socialCards.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  clearInterval(socialCardTimer);
  socialCardTimer = setInterval(() => {
    socialCardIndex = (socialCardIndex + 1) % socialCards.length;
    positionSocialCards();
  }, 5000);
};
if (socialCards.length) {
  positionSocialCards();
  socialCards.forEach((card, index) => card.addEventListener('click', event => {
    if (index === socialCardIndex) return;
    event.preventDefault();
    socialCardIndex = index;
    positionSocialCards();
    startSocialCardTimer();
  }));
  startSocialCardTimer();
}

const formatGuides = [...document.querySelectorAll('.format-guide')];
formatGuides.forEach(guide => guide.addEventListener('toggle', () => {
  if (!guide.open) return;
  formatGuides.forEach(otherGuide => {
    if (otherGuide !== guide) otherGuide.open = false;
  });
}));

const renewalDialog = document.querySelector('.renewal-course-dialog');
if (renewalDialog) {
  const frame = renewalDialog.querySelector('iframe');
  const closeButton = renewalDialog.querySelector('[data-close-course]');
  document.querySelectorAll('[data-course-url]').forEach(button => {
    button.addEventListener('click', () => {
      const courseUrl = button.dataset.courseUrl;
      frame.src = courseUrl.includes('#') ? courseUrl : `${courseUrl}#conteudo-programatico`;
      frame.title = `Conteúdo completo de ${button.closest('article').querySelector('h3').textContent}`;
      renewalDialog.showModal();
    });
  });
  const closeCourseDialog = () => {
    renewalDialog.close();
    frame.removeAttribute('src');
  };
  closeButton.addEventListener('click', closeCourseDialog);
  renewalDialog.addEventListener('click', event => {
    if (event.target === renewalDialog) closeCourseDialog();
  });
}

// Exibe somente a grade detalhada quando uma página de treinamento é aberta
// dentro da janela da renovação.
if (window.self !== window.top && window.location.hash === '#conteudo-programatico' && document.querySelector('#conteudo-programatico')) {
  document.body.classList.add('embedded-course-content');
}
