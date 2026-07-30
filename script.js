(() => {
  'use strict';

  const projectData = {
    casa: {
      type: 'Equipamiento educativo · Palmones',
      title: 'Colegio Casa de la Virgen',
      description: 'Ampliación y rehabilitación de un centro educativo con cocina-comedor, salón de actos, aulas y pabellón polideportivo. Antonio desempeñó funciones de jefatura de obra relacionadas con la planificación, las subcontratas, las certificaciones y el control económico.',
      facts: [
        ['Intervención', 'Ampliación y rehabilitación'],
        ['Uso', 'Centro educativo'],
        ['Responsabilidad', 'Jefatura y control de obra'],
        ['Alcance', 'Aulas, cocina-comedor, salón de actos y pabellón']
      ],
      images: [
        ['assets/images/casa-01.webp', 'assets/images/casa-01-thumb.webp', 'Edificio del Colegio Casa de la Virgen en fase avanzada de ejecución'],
        ['assets/images/casa-02.webp', 'assets/images/casa-02-thumb.webp', 'Vista aérea del complejo educativo terminado'],
        ['assets/images/casa-03.webp', 'assets/images/casa-03-thumb.webp', 'Acceso principal del Colegio Casa de la Virgen'],
        ['assets/images/casa-04.webp', 'assets/images/casa-04-thumb.webp', 'Inicio de la ampliación con la cimentación ejecutada'],
        ['assets/images/casa-05.webp', 'assets/images/casa-05-thumb.webp', 'Estructura y cerramientos durante la ampliación'],
        ['assets/images/casa-06.webp', 'assets/images/casa-06-thumb.webp', 'Trabajos de fachada en el nuevo edificio educativo'],
        ['assets/images/casa-07.webp', 'assets/images/casa-07-thumb.webp', 'Cubierta durante la ejecución del Colegio Casa de la Virgen']
      ]
    },
    cuarton25: {
      type: 'Vivienda unifamiliar · Obra nueva',
      title: 'El Cuartón · Parcela 25',
      description: 'Seguimiento de una vivienda unifamiliar desde las primeras fases estructurales hasta la terminación. Los trabajos incluyeron estructura, cerramientos, instalaciones, piscina y acabados.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda unifamiliar'],
        ['Seguimiento', 'Estructura, envolvente e instalaciones'],
        ['Detalle', 'Piscina, carpinterías y acabados']
      ],
      images: [
        ['assets/images/cuarton25-01.webp', 'assets/images/cuarton25-01-thumb.webp', 'Vivienda terminada con piscina en El Cuartón, parcela 25'],
        ['assets/images/cuarton25-02.webp', 'assets/images/cuarton25-02-thumb.webp', 'Selección de vistas de la vivienda terminada'],
        ['assets/images/cuarton25-03.webp', 'assets/images/cuarton25-03-thumb.webp', 'Armado de cimentación durante el inicio de la obra'],
        ['assets/images/cuarton25-04.webp', 'assets/images/cuarton25-04-thumb.webp', 'Ejecución de la estructura de hormigón'],
        ['assets/images/cuarton25-05.webp', 'assets/images/cuarton25-05-thumb.webp', 'Fachada en fase de cerramientos y revestimientos'],
        ['assets/images/cuarton25-06.webp', 'assets/images/cuarton25-06-thumb.webp', 'Vivienda en la fase final de ejecución']
      ]
    },
    isabel: {
      type: 'Rehabilitación de edificio',
      title: 'Isabel la Católica',
      description: 'Rehabilitación de un inmueble urbano con trabajos en fachada, huecos, balcones y elementos ornamentales. La intervención incluyó la coordinación de trabajos en altura y sobre elementos existentes.',
      facts: [
        ['Intervención', 'Rehabilitación de edificio'],
        ['Tipología', 'Edificio urbano'],
        ['Trabajo', 'Fachada y elementos constructivos'],
        ['Coordinación', 'Trabajos sobre elementos existentes']
      ],
      images: [
        ['assets/images/isabel-01.webp', 'assets/images/isabel-01-thumb.webp', 'Fachada rehabilitada del edificio Isabel la Católica'],
        ['assets/images/isabel-02.webp', 'assets/images/isabel-02-thumb.webp', 'Estado inicial de la fachada antes de la rehabilitación'],
        ['assets/images/isabel-03.webp', 'assets/images/isabel-03-thumb.webp', 'Fachada durante los trabajos de rehabilitación'],
        ['assets/images/isabel-04.webp', 'assets/images/isabel-04-thumb.webp', 'Resultado final de la recuperación de fachada']
      ]
    },
    cuarton55: {
      type: 'Vivienda unifamiliar · Obra nueva',
      title: 'El Cuartón · Parcela 55',
      description: 'La ejecución incluyó carpinterías, mobiliario a medida, cuartos húmedos y urbanización exterior, con coordinación de los distintos oficios durante la fase de acabados.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda unifamiliar'],
        ['Alcance', 'Interiores y espacios exteriores'],
        ['Acabados', 'Carpinterías y mobiliario a medida']
      ],
      images: [
        ['assets/images/cuarton55-01.webp', 'assets/images/cuarton55-01-thumb.webp', 'Vista exterior de la vivienda terminada en El Cuartón, parcela 55'],
        ['assets/images/cuarton55-02.webp', 'assets/images/cuarton55-02-thumb.webp', 'Piscina y espacio exterior de la vivienda'],
        ['assets/images/cuarton55-03.webp', 'assets/images/cuarton55-03-thumb.webp', 'Cocina con mobiliario y encimera a medida'],
        ['assets/images/cuarton55-04.webp', 'assets/images/cuarton55-04-thumb.webp', 'Baño con acabado continuo y lavabos suspendidos'],
        ['assets/images/cuarton55-05.webp', 'assets/images/cuarton55-05-thumb.webp', 'Interior durante la fase final de montaje']
      ]
    },
    faro: {
      type: 'Vivienda unifamiliar',
      title: 'Chalet El Faro',
      description: 'Vivienda con grandes paños acristalados y elementos metálicos a medida. El seguimiento comprendió fachadas, estructura auxiliar, barandillas, encuentros y remates visibles.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda unifamiliar'],
        ['Elementos', 'Fachada, vidrio y estructura metálica'],
        ['Seguimiento', 'Encuentros y remates visibles']
      ],
      images: [
        ['assets/images/faro-01.webp', 'assets/images/faro-01-thumb.webp', 'Vista frontal del Chalet El Faro terminado'],
        ['assets/images/faro-02.webp', 'assets/images/faro-02-thumb.webp', 'Fachada principal con acabado blanco y acceso naranja'],
        ['assets/images/faro-03.webp', 'assets/images/faro-03-thumb.webp', 'Estructura metálica exterior durante el montaje'],
        ['assets/images/faro-04.webp', 'assets/images/faro-04-thumb.webp', 'Detalle inferior de la estructura metálica'],
        ['assets/images/faro-05.webp', 'assets/images/faro-05-thumb.webp', 'Detalle de fachada y barandilla metálica']
      ]
    }
  };

  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const year = document.querySelector('[data-year]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (year) year.textContent = String(new Date().getFullYear());

  const setHeaderState = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      menuToggle.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.09, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const heroCarousel = document.querySelector('[data-hero-carousel]');
  if (heroCarousel) {
    const slides = [...heroCarousel.querySelectorAll('[data-hero-slide]')];
    const dots = [...heroCarousel.querySelectorAll('[data-hero-dot]')];
    const prev = heroCarousel.querySelector('[data-hero-prev]');
    const next = heroCarousel.querySelector('[data-hero-next]');
    const toggle = heroCarousel.querySelector('[data-hero-toggle]');
    const status = heroCarousel.querySelector('[data-hero-status]');
    let currentSlide = 0;
    let autoplayTimer = null;
    let touchStartX = null;
    let userPaused = false;

    if (prefersReducedMotion && toggle) toggle.hidden = true;

    const showSlide = (index, announce = false) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === currentSlide;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', String(active));
      });
      if (announce && status) {
        status.textContent = `Proyecto ${slides[currentSlide].getAttribute('aria-label')}`;
      }
    };

    const stopAutoplay = () => {
      if (autoplayTimer) window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (
        prefersReducedMotion ||
        userPaused ||
        document.hidden ||
        slides.length < 2 ||
        heroCarousel.matches(':hover') ||
        heroCarousel.contains(document.activeElement)
      ) return;
      autoplayTimer = window.setInterval(() => showSlide(currentSlide + 1), 6500);
    };

    const selectSlide = (index) => {
      showSlide(index, true);
      startAutoplay();
    };

    prev?.addEventListener('click', () => selectSlide(currentSlide - 1));
    next?.addEventListener('click', () => selectSlide(currentSlide + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => selectSlide(index)));
    toggle?.addEventListener('click', () => {
      userPaused = !userPaused;
      toggle.textContent = userPaused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label', userPaused ? 'Reanudar carrusel' : 'Pausar carrusel');
      toggle.setAttribute('aria-pressed', String(userPaused));
      if (userPaused) stopAutoplay();
      else startAutoplay();
    });

    heroCarousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectSlide(currentSlide - 1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectSlide(currentSlide + 1);
      }
      if (event.key === 'Home') {
        event.preventDefault();
        selectSlide(0);
      }
      if (event.key === 'End') {
        event.preventDefault();
        selectSlide(slides.length - 1);
      }
    });

    heroCarousel.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch') touchStartX = event.clientX;
    });
    heroCarousel.addEventListener('pointerup', (event) => {
      if (event.pointerType !== 'touch' || touchStartX === null) return;
      const distance = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(distance) < 45) return;
      selectSlide(currentSlide + (distance < 0 ? 1 : -1));
    });

    heroCarousel.addEventListener('mouseenter', stopAutoplay);
    heroCarousel.addEventListener('mouseleave', startAutoplay);
    heroCarousel.addEventListener('focusin', stopAutoplay);
    heroCarousel.addEventListener('focusout', () => window.setTimeout(startAutoplay, 0));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    heroCarousel.classList.add('is-ready');
    showSlide(0);
    startAutoplay();
  }

  const dialog = document.querySelector('[data-project-dialog]');
  if (!dialog) return;

  const closeButton = dialog.querySelector('[data-dialog-close]');
  const mainImage = dialog.querySelector('[data-dialog-image]');
  const imageCount = dialog.querySelector('[data-gallery-count]');
  const thumbnails = dialog.querySelector('[data-dialog-thumbnails]');
  const type = dialog.querySelector('[data-dialog-type]');
  const title = dialog.querySelector('[data-dialog-title]');
  const description = dialog.querySelector('[data-dialog-description]');
  const facts = dialog.querySelector('[data-dialog-facts]');
  const prevButton = dialog.querySelector('[data-gallery-prev]');
  const nextButton = dialog.querySelector('[data-gallery-next]');
  const contactLink = dialog.querySelector('[data-dialog-contact]');

  let currentProject = null;
  let currentIndex = 0;
  let previousFocus = null;

  const setImage = (index) => {
    if (!currentProject) return;
    const total = currentProject.images.length;
    currentIndex = (index + total) % total;
    const [src, , alt] = currentProject.images[currentIndex];
    mainImage.src = src;
    mainImage.alt = alt;
    imageCount.textContent = `${currentIndex + 1} / ${total}`;
    thumbnails.querySelectorAll('button').forEach((button, buttonIndex) => {
      const active = buttonIndex === currentIndex;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-current', active ? 'true' : 'false');
      if (active) button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  };

  const populateDialog = (key) => {
    const data = projectData[key];
    if (!data) return;
    currentProject = data;
    currentIndex = 0;
    type.textContent = data.type;
    title.textContent = data.title;
    description.textContent = data.description;

    facts.replaceChildren();
    data.facts.forEach(([term, value]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = term;
      dd.textContent = value;
      row.append(dt, dd);
      facts.append(row);
    });

    thumbnails.replaceChildren();
    data.images.forEach(([src, thumb, alt], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Mostrar imagen ${index + 1} de ${data.images.length}`);
      const image = document.createElement('img');
      image.src = thumb;
      image.alt = '';
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => setImage(index));
      thumbnails.append(button);

      // Preload the first two images for a faster initial gallery experience.
      if (index < 2) {
        const preload = new Image();
        preload.src = src;
      }
    });

    setImage(0);
  };

  const openDialog = (key, trigger) => {
    populateDialog(key);
    previousFocus = trigger;
    document.body.classList.add('dialog-open');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeButton.focus();
  };

  const closeDialog = () => {
    document.body.classList.remove('dialog-open');
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    if (previousFocus) previousFocus.focus();
  };

  document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => openDialog(button.dataset.project, button));
  });

  closeButton.addEventListener('click', closeDialog);
  prevButton.addEventListener('click', () => setImage(currentIndex - 1));
  nextButton.addEventListener('click', () => setImage(currentIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') setImage(currentIndex - 1);
    if (event.key === 'ArrowRight') setImage(currentIndex + 1);
  });

  contactLink.addEventListener('click', () => {
    document.body.classList.remove('dialog-open');
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  });
})();
