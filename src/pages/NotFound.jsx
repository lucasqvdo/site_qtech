import React from 'react';
import { Link } from 'react-router-dom';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found container">
      <p className="not-found-code">404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado. Veja nossos serviços, o catálogo ou peça um orçamento pelo WhatsApp.</p>
      <div className="not-found-actions">
        <a className="not-found-primary" href={whatsappUrl('Olá, vim pelo site da QTech e quero um orçamento. Pode me ajudar?')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'not_found' })}>Pedir orçamento no WhatsApp</a>
        <Link to="/servicos">Ver serviços</Link>
        <Link to="/loja">Ver catálogo</Link>
      </div>
    </section>
  );
}
