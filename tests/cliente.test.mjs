import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (f) => readFile(new URL(`../${f}`, import.meta.url), 'utf8');

test('hero da home é o mesmo arquivo do preload', async () => {
  const [home, index, prerender] = await Promise.all([read('src/pages/Home.jsx'), read('index.html'), read('scripts/prerender.mjs')]);
  assert.match(home, /hero2-1280\.webp/);
  assert.match(index, /rel="preload" as="image" href="\/optimized\/hero2-768\.webp"/);
  assert.match(prerender, /route !== '\/'/);
});

test('transições sem flash: prefetch em idle e skeleton estável', async () => {
  const [app, home] = await Promise.all([read('src/App.jsx'), read('src/pages/Home.jsx')]);
  assert.match(app, /requestIdleCallback/);
  assert.match(app, /route-skeleton/);
  assert.match(home, /home-sections-skeleton/);
  assert.doesNotMatch(home, /proof-strip/);
});

test('endereço e horário públicos sem CNPJ inventado', async () => {
  const [footer, about] = await Promise.all([read('src/components/Footer.jsx'), read('src/pages/QuemSomos.jsx')]);
  for (const texto of [footer, about]) {
    assert.match(texto, /Av\. Fábio Eduardo Ramos Esquivel, 2900/);
    assert.match(texto, /09941-202/);
    assert.match(texto, /9h às 17h/);
    assert.doesNotMatch(texto, /CNPJ/);
  }
});

test('serviços e páginas SEO legíveis, sem texto claro sobre branco', async () => {
  const [servicos, seo] = await Promise.all([read('src/pages/Servicos.css'), read('src/pages/ServicoSeo.css')]);
  assert.match(servicos, /\.services-page\{background:#f8fbfb;color:#264653\}/);
  assert.match(seo, /\.service-seo-page\{background:#fff;color:#264653\}/);
});

test('páginas com conteúdo próprio, fotos completas e avaliação sem reticências', async () => {
  const [servicos, about, homeCss, avaliacoes] = await Promise.all([
    read('src/pages/Servicos.jsx'), read('src/pages/QuemSomos.jsx'), read('src/pages/Home.css'), read('src/data/avaliacoes.js')]);
  assert.match(servicos, /Não sabe por onde começar\?/);
  assert.match(about, /Fundador e responsável técnico/);
  assert.match(homeCss, /\.projeto-imagem\{height:auto;aspect-ratio:16\/9;object-fit:contain/);
  assert.doesNotMatch(avaliacoes, /Super indico…/);
});
