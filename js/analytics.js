/*
 * Metingen voor Google Analytics 4 (G-8EHNBNNHQB). Staat op elke pagina, direct
 * onder de standaard GA4-tag in de <head>.
 *
 * - contact_click: klik op een mailto:- of tel:-link (methode email/telefoon en
 *   de pagina waarop geklikt werd; geen adressen of nummers).
 * - generate_lead: verstuurd door js/contact-form.js na een geslaagde aanvraag.
 *
 * In GA4 → Beheer → Gebeurtenissen generate_lead als belangrijke gebeurtenis
 * (conversie) markeren.
 */
(function () {
  if (window.audaciousTrack) return;

  const track = (name, params) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  };
  window.audaciousTrack = track;

  document.addEventListener('click', (event) => {
    const link = event.target && event.target.closest
      ? event.target.closest('a[href^="mailto:"], a[href^="tel:"]')
      : null;
    if (!link) return;
    track('contact_click', {
      method: link.getAttribute('href').startsWith('tel:') ? 'telefoon' : 'email',
      link_location: window.location.pathname,
    });
  });
})();
