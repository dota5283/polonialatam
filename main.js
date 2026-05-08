import { services } from './data/services_loader.js';
import { vacancies, vacancyCategories } from './data/vacancies_data.js';
import { timelineSteps } from './data/timeline_data.js';
import { testimonials } from './data/testimonials_data.js';
import { faqs } from './data/faq_data.js';
import { galleryItems } from './data/gallery_data.js';
import { partners } from './data/partners_data.js';
import { polandCities } from './data/cities_data.js';

const APPLY_URL = 'https://polonialatam.glide.page/dl/a400f7/S/3d7e62/r/nROwovCAdgHMQewbfx1W';
const WHATSAPP_URL = 'https://wa.me/message/42VMWIDJJ2UVL1';

const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const hidePageLoader = () => {
  const loader = document.getElementById('page-loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('loaded');
    setTimeout(() => loader.remove(), 700);
  }, 900);
};

const renderServices = async () => {
  const data = await services();
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = data.map((s, i) => `
    <div class="service-card reveal-up" style="transition-delay:${i * 0.08}s">
      <div class="service-icon">
        <i data-lucide="${s.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="font-display font-semibold text-xl mb-3 tracking-tight">${s.title}</h3>
      <p class="text-gray-500 text-[15px] leading-relaxed font-light">${s.description}</p>
      <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="service-link">
        Más información
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
    </div>
  `).join('');
};

const renderVacancyFilters = () => {
  const cont = document.getElementById('vacancy-filters');
  if (!cont) return;
  cont.innerHTML = vacancyCategories.map((c, i) => `
    <button class="vacancy-filter-btn ${i === 0 ? 'active' : ''}" data-category="${c}">
      ${c}
    </button>
  `).join('');

  cont.querySelectorAll('.vacancy-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cont.querySelectorAll('.vacancy-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderVacancies(btn.dataset.category);
    });
  });
};

const renderVacancies = (category = 'Todas') => {
  const grid = document.getElementById('vacancies-grid');
  if (!grid) return;

  const filtered = category === 'Todas' ? vacancies : vacancies.filter(v => v.category === category);

  grid.innerHTML = filtered.map((v, i) => `
    <div class="vacancy-card" style="animation-delay:${i * 0.06}s">
      <div class="vacancy-card-header">
        <div class="vacancy-icon">
          <i data-lucide="${v.icon}" class="w-5 h-5"></i>
        </div>
        ${v.urgent ? '<span class="vacancy-badge-urgent"><span class="pulse-dot"></span>Urgente</span>' : `<span class="vacancy-badge-category">${v.category}</span>`}
      </div>
      <h3 class="font-display font-semibold text-xl mb-1 tracking-tight">${v.title}</h3>
      <div class="flex items-center gap-1.5 text-gray-500 text-sm mb-5">
        <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
        ${v.city}, Polonia
      </div>

      <div class="vacancy-salary">
        <div class="text-xs text-gray-400 uppercase tracking-widest mb-1">Salario estimado</div>
        <div class="flex items-baseline gap-2">
          <span class="font-display font-bold text-2xl text-brand-black">${v.salary}</span>
          <span class="text-sm font-medium text-gray-500">${v.currency} / mes</span>
        </div>
      </div>

      <div class="vacancy-detail">
        <i data-lucide="file-text" class="w-3.5 h-3.5 text-brand-red"></i>
        <span class="text-sm text-gray-600">${v.contract}</span>
      </div>

      <div class="vacancy-benefits">
        ${v.benefits.map(b => `<span class="vacancy-benefit-tag">${b}</span>`).join('')}
      </div>

      <a href="${APPLY_URL}" target="_blank" rel="noopener" class="vacancy-cta">
        Aplicar a esta vacante
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
  initReveal();
};

const renderTimeline = () => {
  const cont = document.getElementById('timeline-steps');
  if (!cont) return;

  cont.innerHTML = timelineSteps.map((s, i) => {
    const isEven = i % 2 === 0;
    return `
      <div class="timeline-step reveal-up" data-side="${isEven ? 'left' : 'right'}">
        <div class="timeline-dot">
          <span>${s.number}</span>
        </div>
        <div class="timeline-card ${isEven ? 'timeline-card-left' : 'timeline-card-right'}">
          <div class="timeline-card-inner">
            <div class="flex items-start justify-between mb-4">
              <div class="timeline-icon">
                <i data-lucide="${s.icon}" class="w-5 h-5"></i>
              </div>
              <span class="timeline-step-number">${s.number}</span>
            </div>
            <h3 class="font-display font-semibold text-xl mb-2 tracking-tight">${s.title}</h3>
            <p class="text-gray-600 text-[15px] leading-relaxed font-light mb-5">${s.description}</p>
            <div class="flex flex-wrap gap-2">
              <span class="timeline-tag">
                <i data-lucide="clock" class="w-3 h-3"></i>
                ${s.duration}
              </span>
              <span class="timeline-tag">
                <i data-lucide="map-pin" class="w-3 h-3"></i>
                ${s.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
};

const renderTestimonials = () => {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  grid.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card reveal-up" style="transition-delay:${i * 0.08}s">
      <div class="testimonial-header">
        <div class="testimonial-photo-wrap">
          <img src="${t.photo}" alt="${t.name}" class="testimonial-photo" loading="lazy" />
          ${t.videoThumb ? `
            <button class="testimonial-play">
              <i data-lucide="play" class="w-4 h-4 fill-current"></i>
            </button>
          ` : ''}
          <span class="testimonial-flag">${t.flag}</span>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-display font-semibold text-white text-base">${t.name}</div>
          <div class="text-white/50 text-xs">${t.role}</div>
          <div class="flex gap-0.5 text-yellow-400 mt-1.5">
            ${Array(t.rating).fill('<i data-lucide="star" class="w-3 h-3 fill-current"></i>').join('')}
          </div>
        </div>
      </div>

      <p class="testimonial-quote">
        <span class="testimonial-quote-mark">"</span>
        ${t.quote}
      </p>

      <div class="testimonial-footer">
        <div class="flex items-center gap-1.5 text-white/50 text-xs">
          <i data-lucide="map-pin" class="w-3 h-3"></i>
          ${t.city}
        </div>
        <div class="testimonial-result">
          <i data-lucide="check-circle-2" class="w-3 h-3"></i>
          ${t.result}
        </div>
      </div>
    </div>
  `).join('');
};

const renderGallery = () => {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = galleryItems.map((g, i) => `
    <div class="gallery-item gallery-item-${g.size}" style="animation-delay:${i * 0.06}s">
      <img src="${g.image}" alt="${g.title}" loading="lazy" />
      <div class="gallery-overlay">
        <div class="gallery-overlay-inner">
          <span class="gallery-tag">${g.tag}</span>
          <h4 class="gallery-title">${g.title}</h4>
          <p class="gallery-desc">${g.description}</p>
        </div>
      </div>
    </div>
  `).join('');
};

const renderPartners = () => {
  const track = document.getElementById('partners-track');
  if (!track) return;
  const items = [...partners, ...partners].map(p => `
    <div class="partner-item">
      <div class="partner-logo">
        <i data-lucide="${p.icon}" class="w-5 h-5"></i>
        <span>${p.name}</span>
      </div>
    </div>
  `).join('');
  track.innerHTML = items;
};

const renderFAQ = () => {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" data-index="${i}">
      <button class="faq-question">
        <span class="flex items-center gap-3">
          <span class="faq-number">0${i + 1}</span>
          <span class="faq-question-text">${f.question}</span>
        </span>
        <span class="faq-icon">
          <i data-lucide="plus" class="w-5 h-5"></i>
        </span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">
          <p>${f.answer}</p>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      list.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
};

const renderPolandMap = () => {
  const group = document.getElementById('map-cities');
  const list = document.getElementById('cities-list');
  if (!group || !list) return;

  group.innerHTML = polandCities.map((c, i) => `
    <g class="map-city" data-index="${i}" style="cursor:pointer">
      <circle cx="${c.x}" cy="${c.y}" r="18" fill="#B22234" opacity="0.12" class="map-city-ring"/>
      <circle cx="${c.x}" cy="${c.y}" r="8" fill="#B22234" opacity="0.25"/>
      <circle cx="${c.x}" cy="${c.y}" r="4" fill="#B22234" class="map-city-dot"/>
      <text x="${c.x + 12}" y="${c.y + 4}" font-family="Poppins, sans-serif" font-weight="600" font-size="13" fill="#1A1A1A">${c.name}</text>
    </g>
  `).join('');

  list.innerHTML = polandCities.map((c, i) => `
    <div class="city-item" data-index="${i}">
      <div class="city-item-inner">
        <div class="city-icon">
          <i data-lucide="map-pin" class="w-4 h-4"></i>
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between mb-1">
            <h4 class="font-display font-semibold">${c.name}</h4>
            <span class="city-count">${c.vacancies} vacantes</span>
          </div>
          <p class="text-sm text-gray-500">${c.description}</p>
        </div>
      </div>
    </div>
  `).join('');

  const mapCities = group.querySelectorAll('.map-city');
  const cityItems = list.querySelectorAll('.city-item');
  const highlight = (idx) => {
    mapCities.forEach(m => m.classList.remove('active'));
    cityItems.forEach(m => m.classList.remove('active'));
    mapCities[idx]?.classList.add('active');
    cityItems[idx]?.classList.add('active');
  };
  mapCities.forEach((m, i) => m.addEventListener('mouseenter', () => highlight(i)));
  cityItems.forEach((m, i) => m.addEventListener('mouseenter', () => highlight(i)));
  highlight(0);
};

const initReveal = () => {
  const els = document.querySelectorAll('.reveal, .reveal-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  els.forEach((el) => io.observe(el));
};

const animateStats = () => {
  const nums = document.querySelectorAll('.stat-number');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString('en-US');
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  nums.forEach((n) => io.observe(n));
};

const initTimelineScroll = () => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const line = document.querySelector('.timeline-line');
  if (line) {
    gsap.fromTo(line, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#timeline-container',
        start: 'top 70%',
        end: 'bottom 70%',
        scrub: 0.8
      }
    });
  }

  document.querySelectorAll('.timeline-dot').forEach(dot => {
    ScrollTrigger.create({
      trigger: dot,
      start: 'top 75%',
      onEnter: () => dot.classList.add('active'),
    });
  });
};

document.addEventListener('DOMContentLoaded', async () => {
  if (window.lucide) lucide.createIcons();
  await renderServices();
  renderVacancyFilters();
  renderVacancies();
  renderTimeline();
  renderTestimonials();
  renderGallery();
  renderPartners();
  renderFAQ();
  renderPolandMap();

  if (window.lucide) lucide.createIcons();
  initReveal();
  animateStats();
  hidePageLoader();

  if (window.gsap) {
    gsap.to('#heroImg', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    setTimeout(() => initTimelineScroll(), 100);
  }
});
