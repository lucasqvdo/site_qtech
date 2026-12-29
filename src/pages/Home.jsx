import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
const HomeSections = lazy(() => import('../components/HomeSections'));
import './Home.css';
import { whatsappUrl, trackWhatsAppClick, serviceWhatsAppMessage } from '../lib/conversion';

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    {
      id: 0,
      tag: "INFRAESTRUTURA",
      title: "Onde há segurança,",
      subtitle: "a vida acontece em paz.",
      desc: "Cuidamos da tecnologia invisível que protege o seu mundo. Vá viajar, trabalhe ou descanse com a certeza de que seu patrimônio está blindado por especialistas.",
      type: "hero",
      image: 1
    },
    {
      id: 1,
      tag: "Câmeras IP",
      title: "A certeza de que tudo está bem,",
      subtitle: "na palma da sua mão.",
      desc: "Conectividade de alta performance e câmeras de alta fidelidade instaladas por especialistas. Acesse suas imagens em tempo real, de qualquer lugar do mundo, com transmissão fluida.",
      type: "service",
      image: 2
    },
    {
      id: 2,
      tag: "CONTROLE DE ACESSO",
      title: "A certeza de quem entra.",
      subtitle: " A paz de quem fica.",
      desc: "Proteja os acessos da sua empresa ou condomínio com o que há de mais seguro. Tecnologia biométrica e facial de alta precisão para garantir que apenas pessoas autorizadas passem.",
      type: "service",
      image: 3
    }
  ];

  // Lógica de Troca Automática com Reset no Clique
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setActiveSlide((prev) => (prev + 1) % slides.length), 8000);
    return () => clearInterval(timer);
  }, [activeSlide, paused, slides.length]);

  return (
    <div className="home-page">
      <section className="hero-refined" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {slides.map((slide, index) => (
          <div key={slide.id} className={`slide-container ${activeSlide === index ? 'active' : ''}`} aria-hidden={activeSlide !== index}>
            {activeSlide === index && (
              <img
                className="hero-bg-img"
                src={`/optimized/hero${slide.image}-1280.webp`}
                srcSet={`/optimized/hero${slide.image}-768.webp 768w, /optimized/hero${slide.image}-1280.webp 1280w, /optimized/hero${slide.image}-1536.webp 1536w`}
                sizes="100vw"
                alt=""
                width="1536"
                height="1024"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            )}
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
                  <a href={whatsappUrl(serviceWhatsAppMessage(slide.tag.toLowerCase()))} target="_blank" rel="noopener noreferrer" className="btn-main btn-whatsapp-primary" onClick={() => trackWhatsAppClick({ placement: 'hero', service: slide.tag })}>Pedir orçamento no WhatsApp</a>
                  <Link to="/loja" className="btn-outline">Explorar Catálogo</Link>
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
              aria-current={activeSlide === i}
            ><span aria-hidden="true"></span></button>
          ))}
          <button type="button" className="hero-pause" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>{paused ? 'Retomar slides' : 'Pausar slides'}</button>
        </div>
      </section>

      {/* SEÇÃO DE DIFERENCIAIS */}
      <section className="pain-points" aria-labelledby="servicos-destaque">
        <div className="container"><h2 id="servicos-destaque">Serviços de segurança eletrônica e infraestrutura</h2></div>
        <div className="container">
          <p className="seo-section-intro">A QTECH projeta e instala soluções de câmeras de segurança, controle de acesso, alarmes e infraestrutura de redes para residências, condomínios e empresas em São Paulo capital, com atendimento também no ABC.</p>          <div className="grid-3">
            <Link className="pain-card" to="/servicos/instalacao-cameras-cftv-sao-paulo">
              <h3>Câmeras e CFTV em São Paulo</h3>
              <p>Projeto, instalação, gravação e acesso pelo celular com infraestrutura organizada.</p>
            </Link>
            <Link className="pain-card" to="/servicos/controle-acesso-facial-sao-paulo">
              <h3>Controle de acesso e facial</h3>
              <p>Facial, biometria e cartão para condomínios, empresas e áreas restritas.</p>
            </Link>
            <Link className="pain-card" to="/servicos/redes-wifi-profissional-sao-paulo">
              <h3>Redes e Wi-Fi profissional</h3>
              <p>Cabeamento, switches e Wi-Fi dimensionados para a operação e para a segurança.</p>
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={null}><HomeSections /></Suspense>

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
            <a href={whatsappUrl('Olá, vim pelo site da QTech e quero uma análise técnica especializada. Pode me ajudar?')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={() => trackWhatsAppClick({ placement: 'home_final_cta' })}>
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;