import React from 'react';
import { projetos } from '../data/projetos';
import { avaliacoes, avaliacoesResumo } from '../data/avaliacoes';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';

export default function HomeSections() {
  return (<>
      {/* SEÇÃO DE PROJETOS REAIS */}
      <section className="projetos" aria-labelledby="projetos-reais">
        <div className="container">
          <h2 id="projetos-reais">Projetos reais e o resultado entregue</h2>
          <p className="projetos-intro">
            Escopo, lugar e resultado de trabalhos em campo. Veja também o vídeo de cada projeto no Instagram.
          </p>
          <div className="projetos-grid">
            {projetos.map((projeto) => (
              <article className="projeto-card" key={projeto.id}>
                <a href={projeto.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver o vídeo do projeto ${projeto.titulo} no Instagram`}>
                  <span className="projeto-video-badge" aria-hidden="true">▶ Ver vídeo</span><img className="projeto-imagem" src={projeto.imagem} alt={`Projeto ${projeto.titulo} em ${projeto.local}`} loading="lazy" decoding="async" width="800" height="450" />
                </a>
                <p className="projeto-data">{projeto.data} — {projeto.local}</p>
                <h3>{projeto.titulo}</h3>
                <p><strong>Resultado:</strong> {projeto.descricao}</p>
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
          <p className="section-cta">
            <a href={whatsappUrl('Olá, vim pelo site da QTech, vi os projetos reais e quero um projeto assim. Pode me ajudar?')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'home_projects' })}>Quero um projeto assim</a>
          </p>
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
          <p className="section-cta">
            <a href={whatsappUrl('Olá, vim pelo site da QTech e quero pedir um orçamento. Pode me ajudar?')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'home_reviews' })}>Pedir orçamento no WhatsApp</a>
          </p>
          <p className="avaliacoes-fonte">
            <a href={avaliacoesResumo.mapsUrl} target="_blank" rel="noopener noreferrer">
              Ver todas as avaliações no Google
            </a>
          </p>
        </div>
      </section>

  </>);
}
