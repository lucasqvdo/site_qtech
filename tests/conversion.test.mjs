import test from 'node:test';
import assert from 'node:assert/strict';
import { whatsappUrl, serviceWhatsAppMessage } from '../src/lib/conversion.js';

test('whatsappUrl codifica mensagem contextual', () => {
  const url = whatsappUrl(serviceWhatsAppMessage('câmeras de segurança'));
  assert.match(url, /^https:\/\/wa\.me\/5511984489030\?text=/);
  assert.equal(decodeURIComponent(url.split('text=')[1]), 'Olá, vim pelo site da QTech e quero um orçamento de câmeras de segurança. Pode me ajudar?');
});
test('whatsappUrl sem mensagem', () => assert.equal(whatsappUrl(), 'https://wa.me/5511984489030'));
