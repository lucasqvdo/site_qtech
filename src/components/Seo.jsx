import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEvent } from '../lib/conversion';
import { SITE_URL, paginasSeo } from '../data/servicosSeo';

const notFoundPage = { titulo: 'Página não encontrada | QTech', descricao: 'A página procurada não foi encontrada. Veja os serviços e o catálogo da QTech.', imagem: '/optimized/logo-512.webp' };

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) { element = document.createElement('meta'); document.head.appendChild(element); }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

function upsertJsonLd(id, data) {
  let element = document.head.querySelector(`script[data-seo="${id}"]`);
  if (!data) { element?.remove(); return; }
  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.dataset.seo = id;
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = paginasSeo[pathname] || notFoundPage;
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const imageUrl = `${SITE_URL}${page.imagem}`;
    document.title = page.titulo;
    upsertMeta('meta[name="description"]', { name: 'description', content: page.descricao });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: page.titulo });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: page.descricao });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: page.servico?.imagemAlt || 'QTech Segurança Eletrônica' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: page.titulo });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: page.descricao });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
    canonical.setAttribute('href', canonicalUrl);

    if (page.servico) {
      upsertJsonLd('service', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: page.servico.nome,
        description: page.servico.descricao,
        url: canonicalUrl,
        image: imageUrl,
        provider: { '@type': 'LocalBusiness', name: 'QTech Segurança Eletrônica', url: `${SITE_URL}/`, telephone: '+55 11 98448-9030' },
        areaServed: [{ '@type': 'City', name: 'São Paulo' }, { '@type': 'AdministrativeArea', name: 'ABC Paulista' }]
      });
      upsertJsonLd('faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.servico.faq.map(([pergunta, resposta]) => ({ '@type': 'Question', name: pergunta, acceptedAnswer: { '@type': 'Answer', text: resposta } }))
      });
      upsertJsonLd('breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE_URL}/servicos` },
          { '@type': 'ListItem', position: 3, name: page.servico.curto, item: canonicalUrl }
        ]
      });
    } else {
      upsertJsonLd('service', null); upsertJsonLd('faq', null); upsertJsonLd('breadcrumb', null);
    }
    trackEvent('page_view', { page_path: pathname, page_title: page.titulo, page_location: canonicalUrl });
  }, [pathname]);
  return null;
}
