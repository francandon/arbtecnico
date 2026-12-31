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
        ['assets/images/casa-02.webp', 'assets/images/casa-02-thumb.webp', 'Vista aérea del complejo educativo terminado'],
        ['assets/images/casa-03.webp', 'assets/images/casa-03-thumb.webp', 'Acceso principal del Colegio Casa de la Virgen'],
        ['assets/images/casa-01.webp', 'assets/images/casa-01-thumb.webp', 'Edificio del Colegio Casa de la Virgen en fase avanzada de ejecución'],
        ['assets/images/casa-04.webp', 'assets/images/casa-04-thumb.webp', 'Inicio de la ampliación con la cimentación ejecutada'],
        ['assets/images/casa-05.webp', 'assets/images/casa-05-thumb.webp', 'Estructura y cerramientos durante la ampliación'],
        ['assets/images/casa-06.webp', 'assets/images/casa-06-thumb.webp', 'Trabajos de fachada en el nuevo edificio educativo'],
        ['assets/images/casa-07.webp', 'assets/images/casa-07-thumb.webp', 'Cubierta durante la ejecución del Colegio Casa de la Virgen']
      ]
    },
    gomezulla: {
      type: 'Centro para mayores · La Línea de la Concepción',
      title: 'Residencia Gómez Ulla',
      description: 'Adecuación funcional de un edificio existente como residencia para personas mayores en La Línea de la Concepción. Las imágenes recogen los trabajos de estructura, la renovación de fachadas, el espacio común con lucernarios y las zonas exteriores.',
      facts: [
        ['Intervención', 'Adecuación funcional de edificio'],
        ['Uso', 'Residencia para personas mayores'],
        ['Ubicación', 'La Línea de la Concepción, Cádiz'],
        ['Trabajos', 'Estructura, fachadas, interiores y exteriores']
      ],
      images: [
        ['assets/images/gomezulla-01.webp', 'assets/images/gomezulla-01-thumb.webp', 'Fachada terminada de la Residencia Gómez Ulla y zona ajardinada'],
        ['assets/images/gomezulla-02.webp', 'assets/images/gomezulla-02-thumb.webp', 'Fachada y cerramiento exterior de la residencia'],
        ['assets/images/gomezulla-03.webp', 'assets/images/gomezulla-03-thumb.webp', 'Espacio común a doble altura con lucernarios'],
        ['assets/images/gomezulla-04.webp', 'assets/images/gomezulla-04-thumb.webp', 'Escalera exterior con barandilla metálica'],
        ['assets/images/gomezulla-05.webp', 'assets/images/gomezulla-05-thumb.webp', 'Fachadas con andamios durante los trabajos'],
        ['assets/images/gomezulla-06.webp', 'assets/images/gomezulla-06-thumb.webp', 'Armado de una losa antes del hormigonado']
      ]
    },
    villacolo: {
      type: 'Vivienda unifamiliar · Chiclana de la Frontera',
      title: 'Villa Colo',
      description: 'Construcción de una vivienda unifamiliar aislada con piscina en Novo Sancti Petri, Chiclana de la Frontera. La secuencia muestra el forjado reticular, los cerramientos de fábrica y los acabados finales, con celosías, piedra y carpintería de madera.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda unifamiliar aislada'],
        ['Ubicación', 'Novo Sancti Petri, Chiclana'],
        ['Acabados', 'Celosías, piedra y madera']
      ],
      images: [
        ['assets/images/villacolo-01.webp', 'assets/images/villacolo-01-thumb.webp', 'Fachada principal de Villa Colo con celosías y portón de madera'],
        ['assets/images/villacolo-02.webp', 'assets/images/villacolo-02-thumb.webp', 'Celosía exterior y recorrido lateral de la vivienda'],
        ['assets/images/villacolo-03.webp', 'assets/images/villacolo-03-thumb.webp', 'Patio de acceso con pavimento de piedra y celosías'],
        ['assets/images/villacolo-04.webp', 'assets/images/villacolo-04-thumb.webp', 'Baño con lavabo de piedra y grifería mural'],
        ['assets/images/villacolo-05.webp', 'assets/images/villacolo-05-thumb.webp', 'Baño con lavabos de piedra sobre encimera de madera'],
        ['assets/images/villacolo-06.webp', 'assets/images/villacolo-06-thumb.webp', 'Armado del forjado reticular durante la ejecución'],
        ['assets/images/villacolo-07.webp', 'assets/images/villacolo-07-thumb.webp', 'Cerramientos de fábrica de ladrillo antes del revestimiento']
      ]
    },
    almendral: {
      type: 'Vivienda unifamiliar · San Roque',
      title: 'Camino del Almendral',
      description: 'Construcción de una vivienda unifamiliar entre medianeras en San Roque. Las fotografías recorren la estructura y los cerramientos, la ejecución de la piscina y los acabados de fachada, con aplacado de piedra y barandillas metálicas caladas.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda entre medianeras'],
        ['Ubicación', 'San Roque, Cádiz'],
        ['Acabados', 'Piedra, celosías metálicas y piscina']
      ],
      images: [
        ['assets/images/almendral-01.webp', 'assets/images/almendral-01-thumb.webp', 'Vivienda terminada en Camino del Almendral'],
        ['assets/images/almendral-02.webp', 'assets/images/almendral-02-thumb.webp', 'Piscina terminada con vistas al paisaje'],
        ['assets/images/almendral-03.webp', 'assets/images/almendral-03-thumb.webp', 'Detalle del revestimiento de piedra en fachada'],
        ['assets/images/almendral-04.webp', 'assets/images/almendral-04-thumb.webp', 'Barandilla metálica calada de la terraza'],
        ['assets/images/almendral-05.webp', 'assets/images/almendral-05-thumb.webp', 'Vestidor con mobiliario de madera a medida'],
        ['assets/images/almendral-06.webp', 'assets/images/almendral-06-thumb.webp', 'Estructura y cerramientos durante la ejecución'],
        ['assets/images/almendral-07.webp', 'assets/images/almendral-07-thumb.webp', 'Vaso de la piscina antes del revestimiento']
      ]
    },
    dragados: {
      type: 'Naves industriales · Campamento, San Roque',
      title: 'Naves Dragados Offshore',
      description: 'Construcción de naves de almacenamiento para Dragados Offshore en los terrenos de Campamento, San Roque. Las imágenes documentan el hormigonado de las losas, el montaje de la estructura metálica y los cerramientos de chapa.',
      facts: [
        ['Intervención', 'Obra nueva industrial'],
        ['Uso', 'Almacenes'],
        ['Ubicación', 'Campamento, San Roque'],
        ['Trabajos', 'Cimentación, estructura metálica y cerramientos']
      ],
      images: [
        ['assets/images/dragados-07.webp', 'assets/images/dragados-07-thumb.webp', 'Nave industrial terminada con puertas correderas'],
        ['assets/images/dragados-01.webp', 'assets/images/dragados-01-thumb.webp', 'Interior de una nave con estructura metálica y lucernarios'],
        ['assets/images/dragados-02.webp', 'assets/images/dragados-02-thumb.webp', 'Vista exterior de las naves terminadas'],
        ['assets/images/dragados-03.webp', 'assets/images/dragados-03-thumb.webp', 'Accesos con puertas correderas de chapa'],
        ['assets/images/dragados-04.webp', 'assets/images/dragados-04-thumb.webp', 'Hormigonado de la losa de cimentación'],
        ['assets/images/dragados-05.webp', 'assets/images/dragados-05-thumb.webp', 'Montaje de la estructura metálica con grúa'],
        ['assets/images/dragados-06.webp', 'assets/images/dragados-06-thumb.webp', 'Estructura metálica de una nave antes del cerramiento']
      ]
    },
    sanroque: {
      type: 'Centro de mayores · San Roque',
      title: 'Residencia San Roque',
      description: 'Construcción de un centro de mayores y centro de día en San Roque. La secuencia recoge la excavación y cimentación, los muros y forjados de hormigón, los cerramientos y los acabados de fachada.',
      facts: [
        ['Intervención', 'Obra nueva'],
        ['Uso', 'Centro de mayores y centro de día'],
        ['Ubicación', 'San Roque, Cádiz'],
        ['Fases', 'De la cimentación a la fachada']
      ],
      images: [
        ['assets/images/sanroque-02.webp', 'assets/images/sanroque-02-thumb.webp', 'Fachada en fase avanzada de ejecución'],
        ['assets/images/residencia-san-roque.webp', 'assets/images/sanroque-01-thumb.webp', 'Residencia San Roque durante los trabajos de fachada'],
        ['assets/images/sanroque-03.webp', 'assets/images/sanroque-03-thumb.webp', 'Excavación y armado de la cimentación'],
        ['assets/images/sanroque-04.webp', 'assets/images/sanroque-04-thumb.webp', 'Muros y pilares de hormigón de la planta inferior'],
        ['assets/images/sanroque-05.webp', 'assets/images/sanroque-05-thumb.webp', 'Apuntalamiento de un forjado'],
        ['assets/images/sanroque-06.webp', 'assets/images/sanroque-06-thumb.webp', 'Cerramientos de ladrillo con andamios']
      ]
    },
    naranjo: {
      type: 'Vivienda unifamiliar · Algeciras',
      title: 'Calle El Naranjo',
      description: 'Construcción de una vivienda unifamiliar aislada en Algeciras. Las fotografías muestran la ejecución de forjados, estructura de hormigón, cerramientos de ladrillo y revestimiento exterior.',
      note: 'Las fotografías documentan distintas fases de la obra. La última imagen es una infografía del proyecto, no una fotografía.',
      facts: [
        ['Intervención', 'Obra nueva residencial'],
        ['Tipología', 'Vivienda unifamiliar aislada'],
        ['Ubicación', 'Algeciras, Cádiz'],
        ['Trabajos', 'Estructura, cerramientos y revestimientos']
      ],
      images: [
        ['assets/images/naranjo-01.webp', 'assets/images/naranjo-01-thumb.webp', 'Vivienda durante los trabajos de revestimiento exterior'],
        ['assets/images/naranjo-02.webp', 'assets/images/naranjo-02-thumb.webp', 'Estructura de hormigón de la vivienda'],
        ['assets/images/naranjo-03.webp', 'assets/images/naranjo-03-thumb.webp', 'Ejecución del forjado con casetones'],
        ['assets/images/naranjo-04.webp', 'assets/images/naranjo-04-thumb.webp', 'Cerramientos de fábrica de ladrillo'],
        ['assets/images/naranjo-05.webp', 'assets/images/naranjo-05-thumb.webp', 'Fachada durante la aplicación del revestimiento'],
        ['assets/images/naranjo-06.webp', 'assets/images/naranjo-06-thumb.webp', 'Infografía del proyecto de la vivienda terminada']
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
    const find = (name) => heroCarousel.querySelector(`[data-hero-${name}]`);
    const slides = [...heroCarousel.querySelectorAll('[data-hero-slide]')];
    const dots = [...heroCarousel.querySelectorAll('[data-hero-dot]')];
    const track = find('track');
    const caption = find('caption');
    const openButton = find('open');
    const toggle = find('toggle');
    let currentSlide = 0;
    let wantedSlide = 0; // ahead of currentSlide while an image is still loading
    let request = 0;
    let touchStartX = null;

    const wrap = (index) => (index + slides.length) % slides.length;

    // Images after the first are requested only when they are about to be needed.
    const loadSlide = (index) => {
      const image = slides[wrap(index)].querySelector('img');
      if (image.dataset.src) {
        image.src = image.dataset.src;
        delete image.dataset.src;
      }
      return image.decode().catch(() => {});
    };

    const showSlide = async (index, announce = false) => {
      const target = wrap(index);
      if (target === wantedSlide) return;
      wantedSlide = target;
      const thisRequest = ++request;
      await loadSlide(target);
      if (thisRequest !== request) return;

      const previous = slides[currentSlide];
      const slide = slides[target];
      currentSlide = target;
      slides.forEach((item) => {
        item.classList.toggle('is-leaving', item === previous);
        item.classList.toggle('is-active', item === slide);
        item.setAttribute('aria-hidden', String(item !== slide));
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === target);
        dot.setAttribute('aria-current', String(dotIndex === target));
      });

      find('type').textContent = slide.dataset.type;
      find('title').textContent = slide.dataset.title;
      find('count').textContent = String(target + 1).padStart(2, '0');
      openButton.dataset.project = slide.dataset.key;
      caption.classList.remove('is-changing');
      void caption.offsetWidth;
      caption.classList.add('is-changing');
      if (announce) find('status').textContent = `Proyecto ${slide.getAttribute('aria-label')}`;

      loadSlide(target + 1);
    };

    const step = (offset) => showSlide(wantedSlide + offset, true);

    find('prev').addEventListener('click', () => step(-1));
    find('next').addEventListener('click', () => step(1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index, true)));

    toggle.addEventListener('click', () => {
      const paused = heroCarousel.classList.toggle('is-paused');
      toggle.setAttribute('aria-label', paused ? 'Reanudar carrusel' : 'Pausar carrusel');
    });

    heroCarousel.addEventListener('animationend', (event) => {
      if (event.animationName === 'hero-progress') showSlide(currentSlide + 1);
    });

    heroCarousel.addEventListener('keydown', (event) => {
      const targets = { ArrowLeft: wantedSlide - 1, ArrowRight: wantedSlide + 1, Home: 0, End: slides.length - 1 };
      if (!(event.key in targets)) return;
      event.preventDefault();
      showSlide(targets[event.key], true);
    });

    track.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch') touchStartX = event.clientX;
    });
    track.addEventListener('pointercancel', () => { touchStartX = null; });
    track.addEventListener('pointerup', (event) => {
      if (touchStartX === null) return;
      const distance = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(distance) >= 45) step(distance < 0 ? 1 : -1);
    });

    heroCarousel.classList.add('is-ready');
    if (prefersReducedMotion) toggle.hidden = true;
    else heroCarousel.classList.add('is-playing');
    loadSlide(1);
  }

  // Without JavaScript every project stays visible; with it, the grid starts with the main ones.
  const projectGrid = document.querySelector('[data-project-grid]');
  const moreButton = document.querySelector('[data-project-more]');
  if (projectGrid && moreButton) {
    const openLabel = moreButton.textContent;
    projectGrid.classList.add('is-collapsed');
    moreButton.hidden = false;
    moreButton.addEventListener('click', () => {
      const collapsed = projectGrid.classList.toggle('is-collapsed');
      moreButton.setAttribute('aria-expanded', String(!collapsed));
      moreButton.textContent = collapsed ? openLabel : 'Ver menos';
      if (collapsed) moreButton.scrollIntoView({ block: 'center' });
      else projectGrid.querySelector('.project-card-extra .project-open').focus({ preventScroll: true });
    });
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
  const note = dialog.querySelector('[data-dialog-note]');
  const defaultNote = note.textContent;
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
    note.textContent = data.note || defaultNote;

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
    [dialog, dialog.querySelector('.dialog-content')].forEach((area) => { area.scrollTop = 0; });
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
