// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';

function Footer() {
  // Função para rolar para o topo ao clicar em um link (opcional, mas recomendado)
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-geral">
      <div className="footer-container">
        
        {/* Coluna 1: Branding */}
        <div className="footer-col">
          <Link to="/" className="footer-logo" onClick={scrollToTop}>
            Q<span>Tech</span>
          </Link>
          <p className="footer-tagline">
            Soluções inteligentes em segurança eletrônica e infraestrutura de redes. 
            Comprometimento com o seu patrimônio.
          </p>
        </div>

        {/* Coluna 2: Navegação Rápida (Páginas Internas) */}
        <div className="footer-col">
          <h4>Navegação</h4>
          <nav className="footer-nav">
            <Link to="/" onClick={scrollToTop}>Início</Link>
            <Link to="/quem-somos" onClick={scrollToTop}>Quem Somos</Link>
            <Link to="/servicos" onClick={scrollToTop}>Serviços</Link>
            <Link to="/loja" onClick={scrollToTop}>Catálogo de Produtos</Link>
            <Link to="/servicos/instalacao-cameras-cftv-sao-paulo" onClick={scrollToTop}>Câmeras em São Paulo</Link>
            <Link to="/servicos/controle-acesso-facial-sao-paulo" onClick={scrollToTop}>Acesso facial em São Paulo</Link>
            <Link to="/servicos/fechaduras-eletronicas-sao-paulo" onClick={scrollToTop}>Fechaduras eletrônicas</Link>
          </nav>
        </div>

        {/* Coluna 3: Contato Direto */}
        <div className="footer-col">
          <h4>Contato</h4>
          <ul className="footer-contact-list">
            <li>
              <a href={whatsappUrl('Olá, vim pelo site da QTech e quero um orçamento. Pode me ajudar?')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'footer' })}>
                📞 (11) 98448-9030
              </a>
            </li>
            <li>
              <a href="mailto:lucas.qtech@gmail.com">
                📧 lucas.qtech@gmail.com
              </a>
            </li>
            <li>📍 Av. Fábio Eduardo Ramos Esquivel, 2900<br />Canhema, Diadema/SP — CEP 09941-202</li>
            <li>🕘 Segunda a sexta, das 9h às 17h</li>
            <li>Foco em São Paulo capital, com atendimento também no ABC.</li>
            <li><a href="https://www.google.com/maps/search/?api=1&query=QTECH&query_place_id=ChIJ25M5hoqrmkkRLUJ9nyGXPBY" target="_blank" rel="noopener noreferrer">Ver a QTech no Google Maps</a></li>
          </ul>
        </div>

        {/* Coluna 4: Social */}
        <div className="footer-col">
          <h4>Siga a QTech</h4>
          <div className="footer-social">
            {/* Link Externo: Usamos <a> em vez de <Link> */}
            <a 
              href="https://www.instagram.com/_q.tech" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              Instagram
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} QTech Segurança Eletrônica. Todos os direitos reservados.</p>
        <p className="footer-dev-info">Foco em São Paulo capital, com atendimento também no ABC paulista.</p>
        <p className="footer-qtecnico">
          QTécnico, plataforma da QTech para empresas e técnicos:{' '}
          <a href="https://qtecnico.com.br" target="_blank" rel="noopener noreferrer">
            qtecnico.com.br
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;