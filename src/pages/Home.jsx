import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projetos } from '../data/projetos';
import { avaliacoes, avaliacoesResumo } from '../data/avaliacoes';
import './Home.css';

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 0,
      tag: "INFRAESTRUTURA",
      title: "Onde há segurança,",
      subtitle: "a vida acontece em paz.",
      desc: "Cuidamos da tecnologia invisível que protege o seu mundo. Vá viajar, trabalhe ou descanse com a certeza de que seu patrimônio está blindado por especialistas.",
      type: "hero",
      image: "/hero1-bg.png" 
    },
    {
      id: 1,
      tag: "Câmeras IP",
      title: "A certeza de que tudo está bem,",
      subtitle: "na palma da sua mão.",
      desc: "Conectividade de alta performance e câmeras de alta fidelidade instaladas por especialistas. Acesse suas imagens em tempo real, de qualquer lugar do mundo, com transmissão fluida.",
      type: "service",
      image: "/hero2-bg.png" 
    },
    {
      id: 2,
      tag: "CONTROLE DE ACESSO",
      title: "A certeza de quem entra.",
      subtitle: " A paz de quem fica.",
      desc: "Proteja os acessos da sua empresa ou condomínio com o que há de mais seguro. Tecnologia biométrica e facial de alta precisão para garantir que apenas pessoas autorizadas passem.",
      type: "service",
      image: "/hero3-bg.png"
    }
  ];

  // Lógica de Troca Automática com Reset no Clique
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 8000);

    // Limpa o timer anterior sempre que o activeSlide muda (via clique ou auto)
    return () => clearInterval(timer);
  }, [activeSlide, slides.length]);

  return (
    <main className="home-page">
      <section className="hero-refined">
        {slides.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`slide-container ${activeSlide === index ? 'active' : ''}`}
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(10, 25, 30, 0.9) 10%, rgba(10, 25, 30, 0.4) 100%), url(${slide.image})` 
            }}
          >
            <div className="container hero-grid">
              <div className="hero-text">
                <div className="status-badge">
                  <span className="dot pulse"></span> {slide.tag}
                </div>
                {index === 0 ? (
                  <h1>{slide.title} <span>{slide.subtitle}</span></h1>
                ) : (
                  <h2>{slide.title} <span>{slide.subtitle}</span></h2>
                )}
                <p>{slide.desc}</p>
                <div className="hero-actions">
                  <Link to="/loja" className="btn-main">Explorar Catálogo</Link>
                  <a href="https://wa.me/5511984489030" target="_blank" rel="noopener noreferrer" className="btn-outline">Falar com um especialista</a>
                </div>
              </div>

              {slide.type === "hero" && (
                <div className="hero-visual">
                  <div className="glass-card">
                    <div className="glass-header">
                      <span className="icon-shield">📱</span>
                      <span className="live-tag">ONLINE</span>
                    </div>
                    <h4>Controle Total</h4>
                    <p>Você no comando de onde estiver.</p>
                    <div className="stat-line"></div>
                    <div className="stat-line short"></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
        <div className="slide-indicators">
          {slides.map((_, i) => (
            <button 
              key={i} 
              className={`indicator ${activeSlide === i ? 'active' : ''}`}
              onClick={() => setActiveSlide(i)}
              aria-label={`Ir para o slide ${i + 1}`}
            ></button>
          ))}
        </div>
      </section>

      {/* SEÇÃO DE DIFERENCIAIS */}
      <section className="pain-points" aria-labelledby="servicos-destaque">
        <div className="container"><h2 id="servicos-destaque">Serviços de segurança eletrônica e infraestrutura</h2></div>
        <div className="container">
          <p className="seo-section-intro">A QTECH projeta e instala soluções de câmeras de segurança, controle de acesso, alarmes e infraestrutura de redes para residências e empresas em São Paulo.</p>          <div className="grid-3">
            <div className="pain-card">
              <h3>CFTV e câmeras de segurança</h3>
              <p>Nossa infraestrutura preventiva garante acesso 24h sem travamentos.</p>
            </div>
            <div className="pain-card">
              <h3>Redes e infraestrutura</h3>
              <p>Projetamos redes Mesh e cabeamento estruturado para cobertura total.</p>
            </div>
            <div className="pain-card">
              <h3>Controle de acesso e alarmes</h3>
              <p>Curadoria Intelbras, Hikvision e Control iD — o padrão ouro.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE PROJETOS REAIS */}
      <section className="projetos" aria-labelledby="projetos-reais">
        <div className="container">
          <h2 id="projetos-reais">Projetos reais da QTECH</h2>
          <p className="projetos-intro">
            Trabalho em campo, com lugar, data e resultado. Veja o vídeo de cada projeto no Instagram.
          </p>
          <div className="projetos-grid">
            {projetos.map((projeto) => (
              <article className="projeto-card" key={projeto.id}>
                <a href={projeto.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver o vídeo do projeto ${projeto.titulo} no Instagram`}>
                  <img className="projeto-imagem" src={projeto.imagem} alt={`Projeto ${projeto.titulo} em ${projeto.local}`} loading="lazy" />
                </a>
                <p className="projeto-data">{projeto.data} — {projeto.local}</p>
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
                <div className="projeto-tags">
                  {projeto.tags.map((tag) => (
                    <span className="projeto-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <a href={projeto.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Ver o projeto no Instagram
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DE AVALIAÇÕES DE CLIENTES */}
      <section className="avaliacoes" aria-labelledby="avaliacoes-clientes">
        <div className="container">
          <h2 id="avaliacoes-clientes">O que dizem nossos clientes</h2>
          <p className="avaliacoes-intro">
            Nota {avaliacoesResumo.notaMedia} no {avaliacoesResumo.fonte}.
          </p>
          <div className="avaliacoes-grid">
            {avaliacoes.map((avaliacao) => (
              <article className="avaliacao-card" key={avaliacao.id}>
                <p className="avaliacao-estrelas" aria-label={`${avaliacao.nota} de 5 estrelas`}>
                  {'★'.repeat(avaliacao.nota)}
                </p>
                <p className="avaliacao-texto">“{avaliacao.texto}”</p>
                {avaliacao.detalhe ? <p className="avaliacao-detalhe">{avaliacao.detalhe}</p> : null}
                <p className="avaliacao-autor">{avaliacao.autor}</p>
              </article>
            ))}
          </div>
          <p className="avaliacoes-fonte">
            <a href={avaliacoesResumo.mapsUrl} target="_blank" rel="noopener noreferrer">
              Ver todas as avaliações no Google
            </a>
          </p>
        </div>
      </section>

      {/* SEÇÃO INSTITUCIONAL — QTÉCNICO (empresas e técnicos) */}
      <section className="qtecnico" aria-labelledby="qtecnico-titulo">
        <div className="container">
          <div className="qtecnico-box">
            <div className="qtecnico-texto">
              <p className="qtecnico-tag">Para empresas e técnicos</p>
              <h2 id="qtecnico-titulo">Conheça o QTécnico</h2>
              <p>
                O QTécnico é a plataforma da QTech para gestão de ordens de
                serviço e equipes técnicas em campo. Para contratar instalação
                ou manutenção de segurança eletrônica, continue falando com a
                QTech pelo WhatsApp.
              </p>
            </div>
            <a
              href="https://qtecnico.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="qtecnico-link"
            >
              Acessar qtecnico.com.br <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO CTA FINAL */}
      <section className="home-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Pronto para assumir o controle?</h2>
            <p>Solicite uma análise técnica especializada.</p>
            <a href="https://wa.me/5511984489030" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Falar com Especialista agora
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;