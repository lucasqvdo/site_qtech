import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (f) => readFile(new URL(`../${f}`, import.meta.url), 'utf8');

test('mobile: flutuante compacta ao rolar e não cobre texto', async () => {
  const [jsx, css, appCss] = await Promise.all([
    read('src/components/WhatsAppFloat.jsx'), read('src/components/WhatsAppFloat.css'), read('src/App.css')]);
  assert.match(jsx, /is-compact/);
  assert.match(jsx, /scrollY > 240/);
  assert.match(css, /\.whatsapp-float\.is-compact\{width:52px/);
  assert.match(css, /is-compact \.whatsapp-float-text\{display:none\}/);
  assert.match(appCss, /padding-bottom:calc\(76px/);
});

test('mobile: gaveta vazia tem WhatsApp e catálogo, menu tem WhatsApp', async () => {
  const [drawer, header] = await Promise.all([
    read('src/components/CarrinhoModal.jsx'), read('src/components/Header.jsx')]);
  assert.match(drawer, /Pedir orçamento no WhatsApp/);
  assert.match(drawer, /to="\/loja"[^>]*>Ver catálogo/);
  assert.match(drawer, /quote_empty/);
  assert.doesNotMatch(drawer, /Continuar Navegando/);
  assert.match(header, /nav-link-whatsapp/);
  assert.match(header, /menu_mobile/);
});

test('hero mostra casa, condomínio e empresa', async () => {
  const home = await read('src/pages/Home.jsx');
  assert.match(home, /hero-publicos/);
  assert.match(home, /<li>Casa<\/li><li>Condomínio<\/li><li>Empresa<\/li>/);
  assert.doesNotMatch(home, /Segurança e Tecnologia para sua empresa/);
});

test('mobile: filtros do catálogo recolhidos com botão acessível', async () => {
  const [loja, css] = await Promise.all([read('src/pages/Loja.jsx'), read('src/pages/Loja.css')]);
  assert.match(loja, /btn-toggle-filtros/);
  assert.match(loja, /aria-expanded=\{filtrosAbertos\}/);
  assert.match(loja, /Filtrar por marca e categoria/);
  assert.match(css, /\.filtros-recolhiveis\{display:none\}/);
  assert.match(css, /\.filtros-recolhiveis\.abertos\{display:block/);
});
