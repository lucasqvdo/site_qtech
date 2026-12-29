export const WHATSAPP_NUMBER = '5511984489030';

export function whatsappUrl(message) {
  const text = message?.trim();
  return text
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;
}

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  const payload = {
    page_path: window.location.pathname,
    ...params,
  };
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
  }
}

export function trackWhatsAppClick({ placement, service } = {}) {
  trackEvent('whatsapp_click', {
    placement: placement || 'unknown',
    ...(service ? { service } : {}),
  });
}

export function serviceWhatsAppMessage(service) {
  return `Olá, vim pelo site da QTech e quero um orçamento de ${service}. Pode me ajudar?`;
}
