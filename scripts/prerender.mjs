import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, paginasSeo, servicosSeo } from '../src/data/servicosSeo.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const lastmod = new Date().toISOString().slice(0, 10);

const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const escapeAttr = escapeHtml;

function replaceMeta(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `    ${replacement}\n  </head>`);
}

function schemaFor(route, page) {
  if (!page.servico) return '';
  const canonical = `${SITE_URL}${route}`;
  const image = `${SITE_URL}${page.imagem}`;
  const graph = [
    {
      '@type': 'Service', name: page.servico.nome, description: page.servico.descricao,
      url: canonical, image,
      provider: { '@type': 'LocalBusiness', name: 'QTech Segurança Eletrônica', url: `${SITE_URL}/`, telephone: '+55 11 98448-9030' },
      areaServed: [{ '@type': 'City', name: 'São Paulo' }, { '@type': 'AdministrativeArea', name: 'ABC Paulista' }]
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.servico.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE_URL}/servicos` },
        { '@type': 'ListItem', position: 3, name: page.servico.curto, item: canonical }
      ]
    }
  ];
  return `<script type="application/ld+json" data-prerender="service">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
}

function staticContent(route, page) {
  if (page.servico) {
    const s = page.servico;
    return `<main><nav><a href="/">Início</a> / <a href="/servicos">Serviços</a> / ${escapeHtml(s.curto)}</nav><p>São Paulo capital e ABC paulista</p><h1>${escapeHtml(s.nome)}</h1><p>${escapeHtml(s.chamada)}</p><p>${escapeHtml(s.intro)}</p><h2>Para quem é</h2><ul>${s.publico.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul><h2>O que pode entrar no projeto</h2><ul>${s.entregas.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul><h2>Como funciona</h2><ol>${s.processo.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol><h2>Área atendida</h2><p>Nosso foco é São Paulo capital. Também atendemos o ABC paulista conforme o escopo e a agenda.</p><h2>Perguntas frequentes</h2>${s.faq.map(([q, a]) => `<h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p>`).join('')}<h2>Outros serviços em São Paulo</h2><ul>${servicosSeo.filter((item) => item.slug !== s.slug).map((item) => `<li><a href="/servicos/${item.slug}">${escapeHtml(item.nome)}</a></li>`).join('')}</ul></main>`;
  }
  const headings = {
    '/servicos': 'Serviços de segurança eletrônica em São Paulo',
    '/quem-somos': 'Quem somos',
    '/loja': 'Catálogo de segurança eletrônica'
  };
  const serviceLinks = servicosSeo.map((s) => `<li><a href="/servicos/${s.slug}">${escapeHtml(s.nome)}</a></li>`).join('');
  if (route === '/') {
    return `<main><p>São Paulo capital e ABC</p><h1>Câmeras, acesso facial e redes em São Paulo</h1><p>Projeto, instalação, configuração e manutenção para casas, condomínios e empresas, com levantamento antes da compra e teste na entrega.</p><p><a href="https://wa.me/5511984489030">Pedir orçamento no WhatsApp</a> · <a href="/servicos">Ver serviços</a></p><h2>Prova antes do catálogo</h2><p>Nota 5,0 no Google. Projetos reais, com lugar e resultado. Marcas trabalhadas: Intelbras, Hikvision, Control iD e TWG.</p><h2>Segurança para casa, condomínio ou empresa</h2><p>Para sua casa: câmeras, fechadura eletrônica e Wi-Fi. Para seu condomínio: acesso facial, câmeras e rede. Para sua empresa: CFTV, acesso por área e rede profissional.</p><nav aria-label="Serviços em São Paulo"><ul>${serviceLinks}</ul></nav><h2>Como funciona</h2><ol><li>Contato</li><li>Levantamento</li><li>Proposta</li><li>Instalação</li><li>Teste e entrega</li></ol><h2>Projetos reais e avaliações</h2><p>Veja escopo, lugar, resultado e avaliações de clientes antes de escolher equipamentos.</p><h2>Perguntas frequentes</h2><h3>O que preciso enviar para pedir orçamento?</h3><p>Cidade ou bairro, tipo de imóvel, objetivo e fotos ou vídeo dos locais.</p><h3>Vocês instalam equipamento que eu já comprei?</h3><p>Sim, após conferir compatibilidade, estado dos equipamentos e infraestrutura.</p><h2>Catálogo de equipamentos</h2><p>Depois de entender o projeto, busque por nome, modelo, marca ou categoria em <a href="/loja">nosso catálogo</a>.</p></main>`;
  }
  if (route === '/quem-somos') {
    return `<main><h1>Quem somos</h1><p>A QTech é conduzida por Lucas Quevedo, fundador e responsável técnico, com foco em São Paulo capital e atendimento também no ABC paulista.</p><h2>Dados da QTech</h2><p>Av. Fábio Eduardo Ramos Esquivel, 2900 - Canhema, Diadema/SP, CEP 09941-202.</p><p>Atendimento de segunda a sexta, das 9h às 17h. WhatsApp (11) 98448-9030.</p><p><a href="https://wa.me/5511984489030">Pedir orçamento no WhatsApp</a> · <a href="/servicos">Ver serviços</a></p></main>`;
  }
  if (route === '/servicos') {
    return `<main><h1>Serviços de segurança eletrônica em São Paulo</h1><p>Escolha pelo que você precisa resolver: ver o imóvel, controlar quem entra, estabilizar a rede, entrar sem chave ou recuperar um sistema parado.</p><nav aria-label="Serviços"><ul>${serviceLinks}</ul></nav><p><a href="https://wa.me/5511984489030">Pedir orçamento no WhatsApp</a></p></main>`;
  }
  return `<main><h1>${escapeHtml(headings[route] || page.titulo)}</h1><p>${escapeHtml(page.descricao)}</p><nav aria-label="Serviços"><ul>${serviceLinks}</ul></nav><p><a href="/loja">Catálogo de equipamentos</a> · <a href="https://wa.me/5511984489030">WhatsApp (11) 98448-9030</a></p></main>`;
}

function render(route, page) {
  const canonical = `${SITE_URL}${route === '/' ? '/' : route}`;
  const image = `${SITE_URL}${page.imagem}`;
  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(page.titulo)}</title>`);
  html = replaceMeta(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${escapeAttr(page.descricao)}" />`);
  html = replaceMeta(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
  html = replaceMeta(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`);
  html = replaceMeta(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeAttr(page.titulo)}" />`);
  html = replaceMeta(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeAttr(page.descricao)}" />`);
  html = replaceMeta(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`);
  html = replaceMeta(html, /<meta property="og:image:alt"[^>]*>/, `<meta property="og:image:alt" content="${escapeAttr(page.servico?.imagemAlt || 'QTech Segurança Eletrônica')}" />`);
  html = replaceMeta(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeAttr(page.titulo)}" />`);
  html = replaceMeta(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeAttr(page.descricao)}" />`);
  html = replaceMeta(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${image}" />`);
  if (route !== '/') html = html.replace(/<link rel="preload" as="image"[^>]*>\n/, '');
  const schema = schemaFor(route, page);
  if (schema) html = html.replace('</head>', `    ${schema}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${staticContent(route, page)}</div>`);
  return html;
}

for (const [route, page] of Object.entries(paginasSeo)) {
  const html = render(route, page);
  if (route === '/') {
    await writeFile(path.join(dist, 'index.html'), html);
  } else {
    const dir = path.join(dist, route.slice(1));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
  }
}

const priorities = { '/': '1.0', '/servicos': '0.9', '/loja': '0.8', '/quem-somos': '0.7' };
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(paginasSeo).map((route) => `  <url>\n    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route === '/' || route === '/loja' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${priorities[route] || '0.9'}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`Pré-renderizadas ${Object.keys(paginasSeo).length} páginas e sitemap com lastmod ${lastmod}.`);
