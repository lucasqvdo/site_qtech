import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';
import './WhatsAppFloat.css';

const messages = {
  '/': 'Olá, vim pelo site da QTech e quero um orçamento de segurança eletrônica. Pode me ajudar?',
  '/servicos': 'Olá, vim pela página de serviços da QTech e quero uma análise técnica. Pode me ajudar?',
  '/loja': 'Olá, vim pelo catálogo da QTech e quero ajuda para escolher equipamentos e instalação. Pode me ajudar?',
  '/quem-somos': 'Olá, vim pela página Quem Somos da QTech e quero um orçamento. Pode me ajudar?',
};

export default function WhatsAppFloat() {
  const { pathname } = useLocation();
  const [compacto, setCompacto] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompacto(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      className={`whatsapp-float${compacto ? ' is-compact' : ''}`}
      href={whatsappUrl(messages[pathname] || messages['/'])}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir orçamento pelo WhatsApp"
      onClick={() => trackWhatsAppClick({ placement: 'floating' })}
    >
      <span aria-hidden="true">✆</span>
      <span className="whatsapp-float-text">Orçamento</span>
    </a>
  );
}
