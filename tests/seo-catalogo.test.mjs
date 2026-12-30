import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { paginasSeo, servicosSeo } from '../src/data/servicosSeo.js';
import { categoriaCatalogo, filtrarProdutos, normalizarTexto } from '../src/lib/catalogo.js';
import { tabelaProdutos } from '../src/data/produtos.js';

test('serviços SEO seguem ordem e mantêm páginas de São Paulo', () => {
  assert.deepEqual(servicosSeo.map((s) => s.curto), [
    'Câmeras e CFTV',
    'Controle de acesso e facial',
    'Redes e Wi-Fi profissional',
    'Fechaduras eletrônicas',
    'Manutenção'
  ]);
  assert.ok(servicosSeo.every((s) => s.nome.includes('São Paulo')));
  assert.ok(servicosSeo.every((s) => s.titulo.includes('São Paulo')));
  assert.ok(servicosSeo.every((s) => s.slug.includes('sao-paulo')));
  assert.ok(servicosSeo.every((s) => !s.tituloVisivel.includes('São Paulo')));
  assert.ok(servicosSeo.every((s) => s.descricao.includes('São Paulo capital e ABC')));
  assert.equal(Object.keys(paginasSeo).length, 9);
});

test('busca do catálogo ignora acentos e encontra modelo/marca', () => {
  assert.equal(normalizarTexto('Câmera Facial'), 'camera facial');
  assert.ok(filtrarProdutos(tabelaProdutos, { busca: 'camera colorvu' }).some((p) => p.nome.includes('ColorVu')));
  assert.ok(filtrarProdutos(tabelaProdutos, { busca: 'DS-K1T343' }).some((p) => p.nome.includes('DS-K1T343')));
  assert.ok(filtrarProdutos(tabelaProdutos, { busca: 'fechadura', marca: 'TWG' }).length >= 1);
});

test('categorias equivalentes são unificadas', () => {
  assert.equal(categoriaCatalogo('Acesso'), 'Controle de Acesso');
  assert.equal(categoriaCatalogo('Alarme'), 'Alarmes');
  const acesso = filtrarProdutos(tabelaProdutos, { categoria: 'Controle de Acesso' });
  assert.ok(acesso.some((p) => p.categoria === 'Acesso'));
  assert.ok(acesso.some((p) => p.categoria === 'Controle de Acesso'));
});

test('sitemap público contém as cinco páginas de serviço', async () => {
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const servico of servicosSeo) assert.match(sitemap, new RegExp(`/servicos/${servico.slug}`));
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
});

test('página de redes usa imagem própria de Wi-Fi', () => {
  const redes = servicosSeo.find((s) => s.slug === 'redes-wifi-profissional-sao-paulo');
  assert.equal(redes.imagem, '/optimized/redes-wifi-1280.webp');
  assert.match(redes.imagemAlt, /Wi-Fi/);
});
