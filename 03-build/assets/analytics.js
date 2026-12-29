// Google Analytics 4. Paste this studio's measurement ID ("G-…") between the quotes to turn
// tracking on. While it is empty, nothing loads and nothing is sent.
const GA_ID = 'G-W8692YRWP2';

// Only the published site is counted, never a local preview.
const LIVE_HOST = 'studio.altitude.yoga';

// Which event a clicked link counts as; null means don't count it.
function clickEvent(link) {
  const url = link.href;
  const text = link.textContent.trim();
  if (url.startsWith('tel:')) return 'phone_click';
  if (url.startsWith('mailto:')) return 'email_click';
  if (/mindbodyonline\.com|mndbdy\.ly/.test(url)) {
    // Mindbody purchase pages: cntr_ is a membership, po_ is the intro offer.
    if (/\/cntr_/.test(url) || /member/i.test(text)) return 'membership_click';
    if (/\/po_/.test(url)) return 'intro_offer_click';
    if (/^buy/i.test(text)) return 'pack_click';
    return 'book_click';
  }
  if (/shop\.altitude\.yoga\/checkout\/.*gift/.test(url)) return 'gift_card_click';
  if (/shop\.altitude\.yoga/.test(url)) return 'shop_click';
  if (/google\.com\/maps/.test(url)) return /review/i.test(text) ? 'reviews_click' : 'directions_click';
  if (/^https?:/.test(url) && link.hostname !== location.hostname
    && /studio\.altitude\.yoga|alignpilates\.fit/.test(link.hostname)) return 'sister_studio_click';
  return null;
}

if (GA_ID && location.hostname === LIVE_HOST) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(tag);

  // Capture phase, so links added later (quiz, intro offer popup) are counted too.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    const name = link && clickEvent(link);
    if (name) {
      window.gtag('event', name, {
        link_text: link.textContent.trim().replace(/\s+/g, ' ').slice(0, 100),
        link_url: link.href.slice(0, 100),
      });
    }
  }, true);
}
