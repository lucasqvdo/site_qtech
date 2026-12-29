import React, { Suspense, lazy, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';

const HomeSections = lazy(() => import('../components/HomeSections'));

const publicos = [
  {
    titulo: 'Para sua casa',
    problema: 'Veja quem chegou, acompanhe as câmeras pelo celular e entre sem depender só da chave.',
    itens: ['Câmeras nos pontos que importam', 'Fechadura eletrônica compatível com a porta', 'Wi-Fi cobrindo a casa e os equipamentos'],
    href: '/servicos/instalacao-cameras-cftv-sao-paulo',
    cta: 'Ver câmeras para residências',
    whatsapp: 'Olá, vim pelo site da QTech e quero um orçamento para minha casa. Pode me ajudar?',
    placement: 'home_casa',
  },
  {
    titulo: 'Para seu condomínio',
    problema: 'Organize portaria, acessos e áreas comuns com registro de quem entra e imagem onde precisa.',
    itens: ['Acesso facial, biometria ou cartão', 'Câmeras em portaria, garagem e áreas comuns', 'Rede preparada para facial e CFTV'],
    href: '/servicos/controle-acesso-facial-sao-paulo',
    cta: 'Ver controle de acesso',
    whatsapp: 'Olá, vim pelo site da QTech e quero um orçamento para meu condomínio. Pode me ajudar?',
    placement: 'home_condominio',
  },
  {
    titulo: 'Para sua empresa',
    problema: 'Proteja estoque, equipe e operação sem travar a rotina de quem precisa circular.',
    itens: ['CFTV para loja, escritório ou galpão', 'Acesso por pessoa e área restrita', 'Rede e Wi-Fi dimensionados para a operação'],
    href: '/servicos/redes-wifi-profissional-sao-paulo',
    cta: 'Ver redes para empresas',
    whatsapp: 'Olá, vim pelo site da QTech e quero um orçamento para minha empresa. Pode me ajudar?',
    placement: 'home_empresa',
  },
];

const servicos = [
  ['Câmeras e CFTV', '/servicos/instalacao-cameras-cftv-sao-paulo'],
  ['Acesso facial', '/servicos/controle-acesso-facial-sao-paulo'],
  ['Redes e Wi-Fi', '/servicos/redes-wifi-profissional-sao-paulo'],
  ['Fechaduras eletrônicas', '/servicos/fechaduras-eletronicas-sao-paulo'],
  ['Manutenção', '/servicos/manutencao-cftv-seguranca-eletronica-sao-paulo'],
];

const etapas = [
  ['Contato', 'Você conta o objetivo, a cidade ou bairro e envia fotos ou vídeo do local.'],
  ['Levantamento', 'Conferimos pontos, distâncias, rede, energia e equipamentos existentes.'],
  ['Proposta', 'Você recebe escopo e itens separados para comparar antes de fechar.'],
  ['Instalação', 'Instalamos com infraestrutura organizada e identificação dos pontos.'],
  ['Teste e entrega', 'Testamos imagem, acesso e aplicativo com você e orientamos o uso.'],
];

const perguntas = [
  ['O que preciso enviar para pedir orçamento?', 'Cidade ou bairro, tipo de imóvel, o que você quer resolver e fotos ou vídeo dos locais. Se já tiver equipamentos, envie também marca e modelo.'],
  ['Vocês instalam equipamento que eu já comprei?', 'Sim, após conferir compatibilidade, estado dos equipamentos e infraestrutura. Se algo não servir para o objetivo, explicamos antes de instalar.'],
  ['O preço depende só da quantidade de câmeras?', 'Não. Distância, passagem de cabos, altura, gravador, armazenamento, rede e energia também influenciam. Por isso o levantamento vem antes do fechamento.'],
  ['Quais regiões vocês atendem?', 'Atendemos São Paulo capital e o ABC paulista, conforme o escopo e a agenda. Conte a cidade ou bairro no primeiro contato para confirmarmos o atendimento.'],
];

function Home() {
  useEffect(() => {
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 900));
    const id = idle(() => import('../components/HomeSections'), { timeout: 2000 });
    return () => { if (window.cancelIdleCallback) window.cancelIdleCallback(id); };
  }, []);
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-titulo">
        <img
          className="hero-bg-img"
          src="/optimized/hero2-1280.webp"
          srcSet="/optimized/hero2-768.webp 768w, /optimized/hero2-1280.webp 1280w, /optimized/hero2-1536.webp 1536w"
          sizes="100vw"
          alt=""
          width="1536"
          height="1024"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
        />
        <div className="container home-hero-grid">
          <div className="hero-text">
            <p className="status-badge"><span className="dot pulse" aria-hidden="true"></span> Atendemos São Paulo capital e ABC</p>
            <h1 id="home-titulo">Câmeras, acesso facial e redes para casa, condomínio e empresa</h1>
            <p>
              Projeto, instalação, configuração e manutenção para casas, condomínios e empresas —
              com levantamento antes da compra e teste na entrega.
            </p>
            <ul className="hero-publicos" aria-label="Quem atendemos">
              <li>Casa</li><li>Condomínio</li><li>Empresa</li>
            </ul>
            <div className="hero-actions">
              <a
                href={whatsappUrl('Olá, vim pelo site da QTech e quero um orçamento de segurança eletrônica. Pode me ajudar?')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-main btn-whatsapp-primary"
                onClick={() => trackWhatsAppClick({ placement: 'hero' })}
              >
                Pedir orçamento no WhatsApp
              </a>
              <Link to="/servicos" className="btn-outline">Ver serviços</Link>
            </div>
          </div>
          <aside className="hero-proof" aria-label="Provas da QTech">
            <p className="hero-proof-rating"><span aria-label="5 de 5 estrelas">★★★★★</span> <strong>5,0 no Google</strong></p>
            <p>Projetos reais, com lugar e resultado.</p>
            <p className="hero-proof-brands">Intelbras · Hikvision · Control iD · TWG</p>
          </aside>
        </div>
      </section>


      <section className="audience" aria-labelledby="para-quem">
        <div className="container">
          <p className="section-kicker">Comece pelo seu cenário</p>
          <h2 id="para-quem">Segurança para casa, condomínio ou empresa</h2>
          <div className="grid-3 audience-grid">
            {publicos.map((publico) => (
              <article className="audience-card" key={publico.titulo}>
                <h3>{publico.titulo}</h3>
                <p>{publico.problema}</p>
                <ul>
                  {publico.itens.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="audience-actions">
                  <Link to={publico.href}>{publico.cta}</Link>
                  <a
                    href={whatsappUrl(publico.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick({ placement: publico.placement })}
                  >
                    Pedir orçamento
                  </a>
                </div>
              </article>
            ))}
          </div>
          <nav className="service-links" aria-label="Serviços da QTech">
            {servicos.map(([nome, href]) => <Link key={href} to={href}>{nome}</Link>)}
          </nav>
        </div>
      </section>

      <section className="how-it-works" aria-labelledby="como-funciona">
        <div className="container">
          <p className="section-kicker">Sem comprar no escuro</p>
          <h2 id="como-funciona">Como funciona</h2>
          <ol className="steps-grid">
            {etapas.map(([titulo, texto], index) => (
              <li key={titulo}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Suspense fallback={<div className="home-sections-skeleton" role="status" aria-label="Carregando projetos e avaliações"></div>}><HomeSections /></Suspense>

      <section className="home-faq" aria-labelledby="perguntas-frequentes">
        <div className="container home-faq-grid">
          <div>
            <p className="section-kicker">Antes de fechar</p>
            <h2 id="perguntas-frequentes">Perguntas frequentes</h2>
            <p>As condições do seu projeto são apresentadas na proposta, antes do fechamento.</p>
          </div>
          <div className="faq-list">
            {perguntas.map(([pergunta, resposta]) => (
              <details key={pergunta}>
                <summary>{pergunta}</summary>
                <p>{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog-cta" aria-labelledby="catalogo-titulo">
        <div className="container catalog-cta-box">
          <div>
            <p className="section-kicker">Equipamentos</p>
            <h2 id="catalogo-titulo">Já sabe o modelo que procura?</h2>
            <p>
              Busque no catálogo por nome, modelo, marca ou categoria e monte o orçamento.
              O valor final do projeto depende também da infraestrutura e da instalação.
            </p>
          </div>
          <Link to="/loja" className="catalog-link">Buscar no catálogo</Link>
        </div>
      </section>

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
            <a href="https://qtecnico.com.br" target="_blank" rel="noopener noreferrer" className="qtecnico-link">
              Acessar qtecnico.com.br <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Conte o que você precisa proteger</h2>
            <p>Envie cidade ou bairro, tipo de imóvel e fotos do local. A QTech responde com o próximo passo do levantamento.</p>
            <a
              href={whatsappUrl('Olá, vim pelo site da QTech e quero um orçamento. Vou enviar cidade/bairro, tipo de imóvel e fotos do local.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              onClick={() => trackWhatsAppClick({ placement: 'home_final_cta' })}
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
