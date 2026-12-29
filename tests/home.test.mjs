import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const home = await readFile(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
const sections = await readFile(new URL('../src/components/HomeSections.jsx', import.meta.url), 'utf8');
const prerender = await readFile(new URL('../scripts/prerender.mjs', import.meta.url), 'utf8');

test('home abre com oferta direta, área atendida equilibrada e WhatsApp antes do catálogo', () => {
  assert.match(home, /Câmeras, acesso facial e redes para casa, condomínio e empresa/);
  assert.match(home, /Atendemos São Paulo capital e ABC/);
  assert.doesNotMatch(home, /Nosso foco é São Paulo|atendem só São Paulo/);
  assert.ok(home.indexOf('Pedir orçamento no WhatsApp') < home.indexOf('Buscar no catálogo'));
  assert.doesNotMatch(home, /Explorar Catálogo/);
});

test('home segue prova, públicos, processo, projetos, avaliações, FAQ e catálogo', () => {
  const markers = [
    '5,0 no Google',
    'Segurança para casa, condomínio ou empresa',
    'Como funciona',
    '<HomeSections />',
    'Perguntas frequentes',
    'Já sabe o modelo que procura?',
    'Conte o que você precisa proteger',
  ];
  const positions = markers.map((marker) => home.indexOf(marker));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.match(sections, /Projetos reais e o resultado entregue/);
  assert.ok(sections.indexOf('projetos-reais') < sections.indexOf('avaliacoes-clientes'));
});

test('prova usa nota e marcas sem quantidade ou idade das avaliações', () => {
  assert.match(home, /5,0 no Google/);
  assert.match(home, /Intelbras · Hikvision · Control iD · TWG/);
  assert.doesNotMatch(home, /\d+ avaliações|há \d+ meses|total de avaliações/i);
});

test('pré-render da home espelha a estrutura comercial', () => {
  assert.match(prerender, /Câmeras, acesso facial e redes para casa, condomínio e empresa/);
  assert.match(prerender, /Atendemos São Paulo capital e ABC/);
  assert.ok(prerender.indexOf('Prova antes do catálogo') < prerender.indexOf('Catálogo de equipamentos'));
});
