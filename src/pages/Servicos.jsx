import React from 'react';
import { Link } from 'react-router-dom';
import './Servicos.css';
import { servicosSeo } from '../data/servicosSeo';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';

function Servicos() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <span className="services-kicker">São Paulo capital e ABC</span>
          <h1>Serviços de segurança eletrônica em São Paulo</h1>
          <p>Projeto, instalação, configuração e manutenção para residências, condomínios, comércios e empresas. Nosso foco é a capital; também atendemos o ABC conforme o escopo.</p>
        </div>
      </section>
      <section className="services-list" aria-label="Serviços da QTech">
        <div className="container services-grid">
          {servicosSeo.map((servico) => (
            <article className="service-card" key={servico.slug}>
              <p className="service-order">{String(servico.ordem).padStart(2, '0')}</p>
              <h2>{servico.nome}</h2>
              <p>{servico.descricao}</p>
              <div className="service-card-actions">
                <Link to={`/servicos/${servico.slug}`}>Ver como funciona</Link>
                <a href={whatsappUrl(`Olá, vim pelo site da QTech e quero um orçamento de ${servico.whatsapp}. Pode me ajudar?`)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'services_card', service: servico.slug })}>Pedir orçamento</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
export default Servicos;
