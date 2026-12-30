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
          <span className="services-kicker">Atendemos São Paulo capital e ABC</span>
          <h1>Serviços de segurança eletrônica</h1>
          <p>Projeto, instalação, configuração e manutenção para residências, condomínios, comércios e empresas. Atendemos São Paulo capital e o ABC paulista, conforme o escopo e a agenda.</p>
        </div>
      </section>
      <section className="services-list" aria-label="Serviços da QTech">
        <div className="container services-grid">
          {servicosSeo.map((servico) => (
            <article className="service-card" key={servico.slug}>
              <p className="service-order">{String(servico.ordem).padStart(2, '0')}</p>
              <h2>{servico.tituloVisivel}</h2>
              <p>{servico.descricao}</p>
              <div className="service-card-actions">
                <Link to={`/servicos/${servico.slug}`}>Ver como funciona</Link>
                <a href={whatsappUrl(`Olá, vim pelo site da QTech e quero um orçamento de ${servico.whatsapp}. Pode me ajudar?`)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'services_card', service: servico.slug })}>Pedir orçamento</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="services-guide" aria-labelledby="por-onde-comecar">
        <div className="container">
          <h2 id="por-onde-comecar">Não sabe por onde começar?</h2>
          <p>Escolha pelo problema que você quer resolver. Se nenhum encaixar, conte o caso no WhatsApp.</p>
          <ul className="services-guide-list">
            <li><Link to="/servicos/instalacao-cameras-cftv-sao-paulo"><strong>Quero ver o imóvel pelo celular</strong><span>Câmeras nos pontos certos, com gravação e acesso remoto.</span></Link></li>
            <li><Link to="/servicos/controle-acesso-facial-sao-paulo"><strong>Quero controlar quem entra</strong><span>Facial, biometria ou cartão para portaria, condomínio e empresa.</span></Link></li>
            <li><Link to="/servicos/redes-wifi-profissional-sao-paulo"><strong>A internet não chega onde precisa</strong><span>Rede cabeada e Wi-Fi dimensionados para o uso real.</span></Link></li>
            <li><Link to="/servicos/fechaduras-eletronicas-sao-paulo"><strong>Quero entrar sem chave</strong><span>Fechadura compatível com a sua porta e com o seu uso.</span></Link></li>
            <li><Link to="/servicos/manutencao-cftv-seguranca-eletronica-sao-paulo"><strong>Meu sistema parou ou está falhando</strong><span>Diagnóstico antes de trocar equipamento.</span></Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
export default Servicos;
