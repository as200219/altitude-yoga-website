// Teacher bios are copied word for word from 01-content/Copy/Altitude Website Info.txt. Do not summarize.
const teachers = [
  {
    name: 'Caroline',
    bio: 'Caroline grew up in Zebulon, NC, and is a full-time freelance artist and instructor who teaches private voice and piano, leads yoga and fitness classes, and performs with opera companies and performing arts organizations. She began practicing yoga in her twenties to support herself through the challenges and triumphs of higher education, and in 2021, completed her RYT(200). Caroline believes the body is our instrument and she strives to create an inclusive space where every body, every story, and every unique “music” is honored as part of the beautiful orchestra of life.',
    image: null
  },
  {
    name: 'Stacy',
    bio: 'Stacy is a Trauma-Informed RYT500 who is also Warriors at Ease (WAE) level 1 trained and Yoga Nidra certified. With more than a decade of experience across a wide range of yoga and sculpt formats, she is incredibly passionate about making movement accessible to everyone regardless of experience, age, or mobility. Expect music-driven, lighthearted vibes.',
    image: 'assets/headshots/Stacy.jpg'
  },
  {
    name: 'Erin',
    bio: 'With nearly 10 years of experience as a 200-hour certified yoga instructor, Erin shares her love of yoga through creative flows inspired by a background in gymnastics and dance. She specializes in vinyasa flow and inversions; and is enthusiastic about helping students learn to challenge themselves in a safe and supportive environment. With classes focused on alignment, strength, and mindfulness, she can guide students through their practice and learn to appreciate what they are capable of.',
    image: 'assets/headshots/Erin.jpg'
  },
  {
    name: 'Sophia',
    bio: 'Sophia is an RYT200 who has a love for movement and helping others cultivate a deeper connection with, and appreciation for, their bodies. She is a former professional dancer who found yoga through injuries and has continued her practice over the last decade. Her classes will focus on vinyasa style yoga, bringing together breath, mind, and body. Expect classes to guide you finding your strength, focus, and surrender on the mat.',
    image: 'assets/headshots/Sophia.jpg'
  },
  {
    name: 'Jennifer',
    bio: 'Jennifer earned her 200- and 300-hour level certifications through Indigo Hot Yoga of Raleigh. In addition, she has completed Empower Movement training through The Yoga Joint, as well as trainings in Yoga Assists, Yin, Trauma Informed/Sensitive Yoga, Yoga Sculpt, Inversions and Arm Balancing, Creative Vinyasa and Functional Movement Sequencing, Breathwork, Yoga Nidra, Myofascial Release, and Yoga for Athletes. A former collegiate dancer at UNC and a lifelong lover of music, Jennifer loves sharing her passion for the healing powers of movement, paired with ever-changing playlists. She loves teaching (and learning from) every unique student, from helping beginners learn the fundamentals, to guiding yogis craving restoration and stillness as a counterbalance to the pace of modern life, to challenging experienced yogis with opportunities to play, explore, and grow. All are welcome.',
    image: 'assets/headshots/Jen.jpg'
  },
  {
    name: 'Amy',
    bio: 'Amy believes that movement is a celebration of what the body can do. Her classes blend a deep love for creative yoga sequencing with an unwavering commitment to inclusivity. Every body, age, and ability level is welcome. Together, Amy and her students build a supportive space to connect and feel right at home. Expect mindful, accessible flows set to fun, hand-crafted playlists that will keep you motivated and smiling.',
    image: null
  },
  {
    name: 'Jessica',
    bio: 'Jessica aims for an unhurried, pressure-free space designed to ground the body and steady the mind. Focusing on deliberate transitions, sustainable strength, and restorative stillness, her classes invite students to move with intention rather than speed. Above all, she seeks to offer an open, steady space where you can simply slow down, breathe, and land back in yourself.',
    image: 'assets/headshots/Jessica.jpg'
  },
  {
    name: 'Kyahna',
    bio: 'Kyahna grew up in San Diego, CA and works in crisis counseling and higher education. She became an RYT200 earlier this year after years of a dedicated personal practice. In her free time, she enjoys doing yoga, playing the piano, listening to music, and spending time with loved ones. Kyahna believes in always giving yourself room to grow - that life is about learning, trying new things, and becoming a better version of yourself along the way.',
    image: null
  }
];

const teacherList = document.querySelector('#teacher-list');
const orderedTeachers = [...teachers].sort((firstTeacher, secondTeacher) => {
  if (firstTeacher.name === 'Stacy') return -1;
  if (secondTeacher.name === 'Stacy') return 1;
  return firstTeacher.name.localeCompare(secondTeacher.name);
});

if (teacherList) {
  const escapeHtml = (value) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

  teacherList.innerHTML = orderedTeachers.map((teacher) => `
    <article class="card">
      ${teacher.image
        ? `<div class="card-img ratio-port"><img src="${escapeHtml(teacher.image)}" alt="Portrait of ${escapeHtml(teacher.name)}" loading="lazy" /></div>`
        : `<div class="card-img ratio-port teacher-photo-coming-soon" role="img" aria-label="Headshot coming soon for ${escapeHtml(teacher.name)}"><span>Coming soon</span></div>`}
      <h3>${escapeHtml(teacher.name)}</h3>
      <p class="teacher-bio">${escapeHtml(teacher.bio)}</p>
      <button type="button" class="bio-toggle" aria-expanded="false">Read more</button>
    </article>
  `).join('');

  const biosFit = () => {
    teacherList.querySelectorAll('.card').forEach((card) => {
      const bio = card.querySelector('.teacher-bio');
      const button = card.querySelector('.bio-toggle');
      if (bio.classList.contains('is-expanded')) return;
      button.hidden = bio.scrollHeight <= bio.clientHeight + 1;
    });
  };

  teacherList.addEventListener('click', (event) => {
    const button = event.target.closest('.bio-toggle');
    if (!button) return;
    const bio = button.previousElementSibling;
    const open = bio.classList.toggle('is-expanded');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Read less' : 'Read more';
  });

  biosFit();
  window.addEventListener('resize', biosFit);
}

// Classes carousel: one row that advances on its own; pauses while the visitor is interacting
const carousel = document.querySelector('#class-carousel');

if (carousel) {
  const prevBtn = document.querySelector('[data-carousel-prev]');
  const nextBtn = document.querySelector('[data-carousel-next]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;
  let paused = false;

  const step = () => {
    const card = carousel.querySelector('.card');
    return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).columnGap || 0) : carousel.clientWidth;
  };
  const atEnd = () => carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 4;

  function advance(direction = 1) {
    if (direction > 0 && atEnd()) carousel.scrollTo({ left: 0 });
    else if (direction < 0 && carousel.scrollLeft <= 4) carousel.scrollTo({ left: carousel.scrollWidth });
    else carousel.scrollBy({ left: step() * direction });
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(() => { if (!paused && !document.hidden) advance(1); }, 4000);
  }

  prevBtn?.addEventListener('click', () => advance(-1));
  nextBtn?.addEventListener('click', () => advance(1));
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); advance(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); advance(-1); }
  });

  const section = carousel.closest('section');
  section.addEventListener('mouseenter', () => { paused = true; });
  section.addEventListener('mouseleave', () => { paused = false; });
  section.addEventListener('focusin', () => { paused = true; });
  section.addEventListener('focusout', () => { paused = false; });
  carousel.addEventListener('touchstart', () => { paused = true; }, { passive: true });
  carousel.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 6000); }, { passive: true });

  start();
}

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('#mobile-menu');

function setMenu(open) {
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
}

menuBtn.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !menu.hidden) setMenu(false); });
window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

// Intro offer on the home page (<body data-intro-offer>):
// - a popup that opens shortly after a first visit; closing it hides it for 14 days, tapping the offer for 60
//   (add ?intro to the home page address to see it again);
// - a small "$49 intro offer" button in the corner that always stays once the popup is out of the way, and goes
//   straight to checkout. It hides while the popup is open or while the home page offer section is on screen.
(() => {
  const OFFER_URL = 'https://go.mindbodyonline.com/book/app/pricing/bus_11kYocSnjfBhZtcLdB/po_11kYocSnjfBhZPdSLJ';
  const KEY = 'altitude-intro-offer';
  const DAY = 86400000;
  if (!document.body.hasAttribute('data-intro-offer')) return;
  const forced = new URLSearchParams(location.search).has('intro');

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  const remember = (days) => { try { localStorage.setItem(KEY, JSON.stringify({ until: Date.now() + days * DAY })); } catch { /* private mode */ } };
  const saved = read();
  const showPopup = forced || !(saved && saved.until > Date.now());

  // Corner button
  const pill = document.createElement('a');
  pill.className = 'intro-pill';
  pill.href = OFFER_URL;
  pill.target = '_blank';
  pill.rel = 'noopener';
  pill.innerHTML = '<span class="intro-pill-new">New here?</span><span class="intro-pill-offer">2 weeks unlimited <strong>$49</strong></span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>';
  pill.setAttribute('aria-label', 'New student intro offer: two weeks unlimited for $49');
  document.body.append(pill);

  let ready = !showPopup;
  let sectionInView = false;
  let popOpen = false;
  const updatePill = () => pill.classList.toggle('is-visible', ready && !sectionInView && !popOpen && !document.body.classList.contains('menu-open'));
  new MutationObserver(updatePill).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const section = document.querySelector('#intro-offer');
  if (section && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { sectionInView = entry.isIntersecting; updatePill(); }).observe(section);
  }
  updatePill();
  if (!showPopup) return;

  // Popup
  const pop = document.createElement('div');
  pop.className = 'intro-pop';
  pop.innerHTML = `
    <div class="intro-pop-backdrop" data-intro-close></div>
    <div class="intro-pop-card" role="dialog" aria-modal="true" aria-labelledby="intro-pop-title" tabindex="-1">
      <button type="button" class="intro-pop-close" data-intro-close aria-label="Close">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" /></svg>
      </button>
      <div class="intro-pop-photo">
        <img src="assets/studio/move-reverse-warrior-assist.jpg" alt="" loading="lazy" />
      </div>
      <div class="intro-pop-body">
        <p class="eyebrow">New student intro offer</p>
        <h2 id="intro-pop-title">Two Weeks<br /><em>Unlimited</em></h2>
        <div class="intro-deal"><strong class="intro-deal-price">$49</strong><span class="intro-deal-tag">Just $3.50 a day</span></div>
        <p class="intro-pop-text">Take every class as often as you like for 14 days.</p>
        <a class="btn btn-solid" href="${OFFER_URL}" target="_blank" rel="noopener" data-intro-claim>Claim the offer</a>
        <button type="button" class="intro-pop-later" data-intro-close>Maybe later</button>
      </div>
    </div>`;
  document.body.append(pop);

  const card = pop.querySelector('.intro-pop-card');
  const phone = window.matchMedia('(max-width: 700px)');
  let lastFocus = null;

  function open() {
    if (popOpen) return;
    if (document.body.classList.contains('menu-open')) { ready = true; updatePill(); return; }
    popOpen = true;
    updatePill();
    lastFocus = document.activeElement;
    pop.classList.add('is-open');
    if (!phone.matches) card.focus({ preventScroll: true });
  }

  function close(days = 14) {
    pop.classList.remove('is-open');
    popOpen = false;
    ready = true;
    updatePill();
    if (!forced) remember(days);
    if (lastFocus && !phone.matches) lastFocus.focus({ preventScroll: true });
  }

  pop.addEventListener('click', (event) => {
    if (event.target.closest('[data-intro-claim]')) close(60);
    else if (event.target.closest('[data-intro-close]')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && popOpen) close();
  });

  setTimeout(open, forced ? 300 : 1200);
})();
