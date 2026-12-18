// Wepink - interações do projeto acadêmico
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');

  // Cabeçalho compacto ao rolar a página
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Alternância das mensagens do topo
  const msgs = [...document.querySelectorAll('.topbar .msg')];
  if (msgs.length > 1) {
    let currentMsg = 0;
    setInterval(() => {
      msgs[currentMsg].classList.remove('on');
      currentMsg = (currentMsg + 1) % msgs.length;
      msgs[currentMsg].classList.add('on');
    }, 5000);
  }

  // Carrossel principal: só é executado na página inicial
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dots i')];
  if (slides.length) {
    let current = Math.max(0, slides.findIndex(slide => slide.classList.contains('on')));
    let timer;
    const goTo = (index) => {
      slides[current].classList.remove('on');
      if (dots[current]) dots[current].classList.remove('on');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('on');
      if (dots[current]) dots[current].classList.add('on');
    };
    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 6000);
    };
    const previous = document.querySelector('.hero .hnav.l');
    const next = document.querySelector('.hero .hnav.r');
    if (previous) previous.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    if (next) next.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach((dot, index) => dot.addEventListener('click', () => { goTo(index); startAuto(); }));
    startAuto();
  }

  // Carrosséis de produtos. Nas páginas de categoria, os botões podem não existir.
  document.querySelectorAll('.car').forEach(carousel => {
    const track = carousel.querySelector('.track');
    if (!track) return;
    const firstCard = track.querySelector('.card');
    if (!firstCard) return;
    const move = () => firstCard.getBoundingClientRect().width +
      (parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0);
    const left = carousel.querySelector('.cnav.l');
    const right = carousel.querySelector('.cnav.r');
    if (left) left.addEventListener('click', () => track.scrollBy({ left: -move(), behavior: 'smooth' }));
    if (right) right.addEventListener('click', () => track.scrollBy({ left: move(), behavior: 'smooth' }));
  });

  // Contador visual do carrinho
  const cartLink = document.querySelector('.hlinks a.ico:last-child');
  let cartCount = 0;
  let counter = null;
  if (cartLink) {
    cartLink.style.position = 'relative';
    counter = document.createElement('span');
    counter.className = 'cart-count';
    counter.textContent = '0';
    cartLink.appendChild(counter);
  }

  // Adicionar ao carrinho
  document.querySelectorAll('.add').forEach(button => {
    button.addEventListener('click', () => {
      cartCount += 1;
      if (counter) counter.textContent = cartCount;
      button.classList.add('ok');
      button.setAttribute('aria-label', 'Produto adicionado ao carrinho');
      setTimeout(() => {
        button.classList.remove('ok');
        button.setAttribute('aria-label', 'Adicionar ao carrinho');
      }, 900);
    });
  });

  document.querySelectorAll('.buy').forEach(button => {
    button.addEventListener('click', () => {
      cartCount += 1;
      if (counter) counter.textContent = cartCount;
      const originalText = button.textContent;
      button.textContent = 'Adicionado ✓';
      setTimeout(() => { button.textContent = originalText; }, 1200);
    });
  });

  // Busca simples: filtra os produtos exibidos na página atual
  const searchInput = document.querySelector('.search input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
      const cards = [...document.querySelectorAll('.card')];
      cards.forEach(card => {
        const content = card.textContent.toLocaleLowerCase('pt-BR');
        card.hidden = term !== '' && !content.includes(term);
      });
    });
    const searchForm = document.querySelector('.search');
    if (searchForm) searchForm.addEventListener('submit', event => event.preventDefault());
  }

  // Botão "mostrar mais" dá retorno visual sem simular carregamento inexistente
  document.querySelectorAll('.more button').forEach(button => {
    button.addEventListener('click', () => {
      button.textContent = 'Você está vendo todos os produtos desta página';
      button.disabled = true;
      button.style.opacity = '.75';
    });
  });

  // Voltar ao topo
  const topLink = document.getElementById('top');
  if (topLink) {
    topLink.addEventListener('click', event => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Evita que links demonstrativos com # mudem a posição da página
  document.querySelectorAll('a[href="#"]').forEach(link => {
    if (link.id !== 'top') link.addEventListener('click', event => event.preventDefault());
  });
});
