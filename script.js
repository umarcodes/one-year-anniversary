/* =========================
   CONFIG
========================= */
const CONFIG = {
  couple: {
    partner1: 'Your Name',
    partner2: "Your Wife's Name",
  },
  dates: {
    anniversaryStart: 'December 16, 2024',
    anniversaryEnd: 'December 16, 2025',
    weddingDate: 'December 16, 2024',
  },
  hero: {
    subtitle: 'Celebrating One Year',
    quote:
      "One year of love, laughter, and endless beautiful memories together. Here's to forever with you.",
    scrollHint: 'Scroll to explore',
  },
  story: {
    sectionSubtitle: 'Our Journey',
    sectionTitle: 'Our Story',
    intro:
      "Every love story is beautiful, but ours is my favorite. From the moment our paths crossed, I knew my life would never be the same. Here's a glimpse into the journey that led us to say 'I do.'",
    closing: 'And this is just the beginning of our forever...',
    // left/right alternates automatically if you omit "side"
    timeline: [
      {
        title: 'The Day We Met',
        date: 'Your date here',
        text: 'Share the story of how you first met. Was it love at first sight, or did it bloom over time?',
        icon: 'calendar',
      },
      {
        title: 'Our First Date',
        date: 'Your date here',
        text: 'Describe your first official date together. Where did you go? What made it special?',
        icon: 'location',
      },
      {
        title: 'The Proposal',
        date: 'Your date here',
        text: 'Tell the story of the magical moment when you asked the most important question.',
        icon: 'heart',
      },
      {
        title: 'Our Wedding Day',
        date: 'December 16, 2024',
        text: "The day you said 'I do' and began your beautiful journey as husband and wife.",
        icon: 'star',
      },
    ],
  },
  gallery: {
    enableLightbox: true,
    loop: true,
    keyboardNav: true,
    closeOnBackdrop: true,
    note: 'Click on any photo to view it larger',
    description:
      "A collection of our favorite moments together. Each photo tells a story of love, joy, and the beautiful life we're building together.",
    photos: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop',
        alt: 'Wedding ceremony',
        caption: 'Our wedding day',
      },
      {
        src: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=800&auto=format&fit=crop',
        alt: 'Couple portrait',
        caption: 'First dance',
      },
      {
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop',
        alt: 'Celebration',
        caption: 'Celebrating together',
      },
      {
        src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800&auto=format&fit=crop',
        alt: 'Romantic moment',
        caption: 'A quiet moment',
      },
      {
        src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&auto=format&fit=crop',
        alt: 'Happy couple',
        caption: 'Forever starts here',
      },
      {
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop',
        alt: 'Love story',
        caption: 'Our love story',
      },
    ],
  },
  footer: {
    title: 'Happy Anniversary, My Love',
    message:
      "Thank you for being my partner, my best friend, and the love of my life. Here's to many more years of adventures, laughter, and love together.",
    badge: '1 Year of Forever',
    creditPrefix: 'Made with',
    creditSuffix: 'for our special day',
  },
};

/* =========================
   HELPERS
========================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function setText(sel, value) {
  const el = typeof sel === 'string' ? $(sel) : sel;
  if (el) el.textContent = value ?? '';
}

function setBind(key, value) {
  $$(`[data-bind="${key}"]`).forEach((el) => (el.textContent = value ?? ''));
}

/* =========================
   ICONS (inline SVG)
========================= */
function milestoneIconSvg(kind) {
  // Uses your existing CSS (.milestone-icon svg { width/height/color... })
  switch (kind) {
    case 'calendar':
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>`;
    case 'location':
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>`;
    case 'star':
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>`;
    case 'heart':
    default:
      return `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>`;
  }
}

/* =========================
   RENDER: STORY TIMELINE
========================= */
function renderTimeline() {
  const timeline = $('#timeline');
  if (!timeline) return;

  // Keep the line element if it exists (your CSS expects it)
  const line = timeline.querySelector('.timeline-line');

  // Clear everything except timeline-line
  timeline.innerHTML = '';
  if (line) timeline.appendChild(line);
  else {
    const l = document.createElement('div');
    l.className = 'timeline-line';
    timeline.appendChild(l);
  }

  const items = CONFIG.story.timeline || [];
  items.forEach((m, i) => {
    const side = m.side || (i % 2 === 0 ? 'left' : 'right'); // default alternating

    const wrap = document.createElement('div');
    wrap.className = `milestone milestone-${side}`;

    wrap.innerHTML = `
      <div class="milestone-card">
        <div class="milestone-header">
          <div class="milestone-icon">
            ${milestoneIconSvg(m.icon)}
          </div>
          <span class="milestone-date">${m.date || ''}</span>
        </div>
        <h3>${m.title || ''}</h3>
        <p>${m.text || ''}</p>
      </div>
      <div class="timeline-dot"></div>
    `;

    timeline.appendChild(wrap);
  });
}

/* =========================
   INJECT TEXT INTO HTML
========================= */
function injectContent() {
  const range = `${CONFIG.dates.anniversaryStart} — ${CONFIG.dates.anniversaryEnd}`;
  const names = `${CONFIG.couple.partner1} & ${CONFIG.couple.partner2}`;

  // Generic data-bind fields (works with your latest HTML)
  setBind('heroSubtitle', CONFIG.hero.subtitle);
  setBind('partner1', CONFIG.couple.partner1);
  setBind('partner2', CONFIG.couple.partner2);
  setBind('dateRange', range);
  setBind('heroQuote', `"${CONFIG.hero.quote}"`);
  setBind('scrollHint', CONFIG.hero.scrollHint);

  setBind('storySectionSubtitle', CONFIG.story.sectionSubtitle);
  setBind('storySectionTitle', CONFIG.story.sectionTitle);
  setBind('storyIntro', `"${CONFIG.story.intro}"`);
  setBind('storyClosing', `"${CONFIG.story.closing}"`);

  setBind('gallerySectionSubtitle', 'Captured Moments');
  setBind('gallerySectionTitle', 'Our Memories');
  setBind('galleryDescription', CONFIG.gallery.description);
  setBind('galleryNote', CONFIG.gallery.note);

  setBind('footerTitle', CONFIG.footer.title);
  setBind('footerMessage', `"${CONFIG.footer.message}"`);
  setBind('footerBadge', CONFIG.footer.badge);
  setBind('footerNames', names);
  setBind('footerDate', `Est. ${CONFIG.dates.weddingDate}`);
  setBind('footerCreditPrefix', CONFIG.footer.creditPrefix);
  setBind('footerCreditSuffix', CONFIG.footer.creditSuffix);
}

/* =========================
   (Optional) Gallery render
   - Only if your HTML uses #photo-grid as empty container
========================= */
function renderGalleryIfEmptyContainer() {
  const grid = $('#photo-grid');
  if (!grid) return;

  // If grid already has children, assume you hard-coded it
  if (grid.children.length > 0) return;

  CONFIG.gallery.photos.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = `photo-item${i === 0 ? ' photo-large' : ''}`;
    item.setAttribute('data-photo-index', String(i));
    item.onclick = () => openLightbox(i);

    item.innerHTML = `
      <img src="${p.src}" alt="${p.alt || ''}" />
      <div class="photo-overlay"><p>${p.caption || ''}</p></div>
      <div class="photo-heart">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </div>
    `;
    grid.appendChild(item);
  });
}

/* =========================
   LIGHTBOX (same API your HTML calls)
========================= */
let currentPhotoIndex = 0;

function openLightbox(index) {
  if (!CONFIG.gallery.enableLightbox) return;

  const photos = CONFIG.gallery.photos;
  if (!photos[index]) return;
  currentPhotoIndex = index;

  const lightbox = $('#lightbox');
  const img = $('#lightbox-image');
  const cap = $('#lightbox-caption');

  if (img) {
    img.src = photos[index].src;
    img.alt = photos[index].alt || '';
  }
  if (cap) cap.textContent = photos[index].caption || '';

  if (lightbox) lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = $('#lightbox');
  if (lightbox) lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

function navigatePhoto(dir) {
  const photos = CONFIG.gallery.photos;
  if (!photos.length) return;

  let next = currentPhotoIndex + dir;

  if (next < 0) next = CONFIG.gallery.loop ? photos.length - 1 : 0;
  if (next >= photos.length) next = CONFIG.gallery.loop ? 0 : photos.length - 1;

  currentPhotoIndex = next;

  const img = $('#lightbox-image');
  const cap = $('#lightbox-caption');

  if (img) {
    img.src = photos[currentPhotoIndex].src;
    img.alt = photos[currentPhotoIndex].alt || '';
  }
  if (cap) cap.textContent = photos[currentPhotoIndex].caption || '';
}

/* =========================
   EVENTS
========================= */
function bindLightboxEvents() {
  const lightbox = $('#lightbox');
  if (!lightbox) return;

  if (CONFIG.gallery.closeOnBackdrop) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  if (CONFIG.gallery.keyboardNav) {
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;

      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigatePhoto(-1);
      if (e.key === 'ArrowRight') navigatePhoto(1);
    });
  }
}

/* =========================
   EXPOSE for inline HTML onclick
========================= */
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.navigatePhoto = navigatePhoto;

/* =========================
   INIT
========================= */
document.addEventListener('DOMContentLoaded', () => {
  injectContent();
  renderTimeline(); // <-- THIS is what fixes "Our Story"
  renderGalleryIfEmptyContainer();
  bindLightboxEvents();
});
