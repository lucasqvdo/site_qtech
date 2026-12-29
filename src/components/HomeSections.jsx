import React from 'react';
import { projetos } from '../data/projetos';
import { avaliacoes, avaliacoesResumo } from '../data/avaliacoes';

export default function HomeSections() {
  return (<>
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
                  <img className="projeto-imagem" src={projeto.imagem} alt={`Projeto ${projeto.titulo} em ${projeto.local}`} loading="lazy" decoding="async" width="800" height="450" />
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

  </>);
}
