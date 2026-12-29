import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AREA_ATENDIDA, CIDADES_ABC, servicoPorSlug, servicosSeo } from '../data/servicosSeo';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';
import NotFound from './NotFound';
import './ServicoSeo.css';

export default function ServicoSeo() {
  const { slug } = useParams();
  const servico = servicoPorSlug(slug);
  if (!servico) return <NotFound />;
  const outros = servicosSeo.filter((item) => item.slug !== slug);
  const mensagem = `Olá, vim pelo site da QTech e quero um orçamento de ${servico.whatsapp}. Pode me ajudar?`;

  return (
    <article className="service-seo-page">
      <section className="service-seo-hero">
        <div className="container service-seo-hero-grid">
          <div>
            <nav className="service-breadcrumb" aria-label="Caminho da página">
              <Link to="/">Início</Link><span aria-hidden="true">/</span><Link to="/servicos">Serviços</Link><span aria-hidden="true">/</span><span>{servico.curto}</span>
            </nav>
            <p className="service-seo-kicker">{AREA_ATENDIDA}</p>
            <h1>{servico.nome}</h1>
            <p className="service-seo-call">{servico.chamada}</p>
            <p>{servico.intro}</p>
            <div className="service-seo-actions">
              <a className="btn-whatsapp" href={whatsappUrl(mensagem)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'service_seo_hero', service: servico.slug })}>Pedir orçamento no WhatsApp</a>
              <Link className="btn-outline" to="/loja">Ver equipamentos</Link>
            </div>
          </div>
          <img src={servico.imagem} alt={servico.imagemAlt} width="1280" height="853" fetchPriority="high" decoding="async" />
        </div>
      </section>

      <section className="container service-seo-section" aria-labelledby="para-quem">
        <h2 id="para-quem">Para quem é</h2>
        <div className="service-seo-cards">
          {servico.publico.map((item) => <div className="service-seo-card" key={item}>{item}</div>)}
        </div>
      </section>

      <section className="container service-seo-section service-seo-two" aria-labelledby="o-que-entra">
        <div>
          <h2 id="o-que-entra">O que pode entrar no projeto</h2>
          <ul>{servico.entregas.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h2>Como funciona</h2>
          <ol>{servico.processo.map((item) => <li key={item}>{item}</li>)}</ol>
        </div>
      </section>

      <section className="container service-seo-section service-area" aria-labelledby="area-atendida">
        <h2 id="area-atendida">Área atendida</h2>
        <p>Nosso foco é <strong>São Paulo capital</strong>. Também atendemos o ABC paulista, incluindo {CIDADES_ABC.join(', ')}, conforme o escopo e a agenda. Conte o bairro e o tipo de imóvel no primeiro contato para confirmarmos o atendimento.</p>
      </section>

      <section className="container service-seo-section" aria-labelledby="perguntas">
        <h2 id="perguntas">Perguntas frequentes</h2>
        <div className="service-faq">
          {servico.faq.map(([pergunta, resposta]) => (
            <details key={pergunta}><summary>{pergunta}</summary><p>{resposta}</p></details>
          ))}
        </div>
      </section>

      <section className="container service-seo-section" aria-labelledby="outros-servicos">
        <h2 id="outros-servicos">Outros serviços em São Paulo</h2>
        <div className="service-related">
          {outros.map((item) => <Link key={item.slug} to={`/servicos/${item.slug}`}>{item.curto}<span aria-hidden="true"> →</span></Link>)}
        </div>
        <div className="service-seo-final">
          <h2>Quer uma análise do seu caso?</h2>
          <p>Envie o bairro, o tipo de imóvel e o que você precisa resolver. A partir disso indicamos o próximo passo.</p>
          <a className="btn-whatsapp" href={whatsappUrl(mensagem)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'service_seo_final', service: servico.slug })}>Falar com a QTech</a>
        </div>
      </section>
    </article>
  );
}
