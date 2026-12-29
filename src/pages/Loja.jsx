// src/pages/Loja.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CardProduto from '../components/CardProduto';
import { tabelaProdutos } from '../data/produtos';
import './Loja.css';
import { trackEvent } from '../lib/conversion';
import { categoriaCatalogo, filtrarProdutos } from '../lib/catalogo';

function Loja({ onAdicionar, onVerDetalhes, onAbrirCarrinho }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [busca, setBusca] = useState(searchParams.get('q') || '');
  const [categoriaAtiva, setCategoriaAtiva] = useState(searchParams.get('categoria') || 'Todos');
  const [marcaAtiva, setMarcaAtiva] = useState(searchParams.get('marca') || 'Todas');
  const [viewMode, setViewMode] = useState('grid');
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  // Estado para controlar a exibição e o texto da notificação do carrinho
  const [notificacao, setNotificacao] = useState({ visivel: false, texto: '' });

  const categorias = ['Todos', ...new Set(tabelaProdutos.map(p => categoriaCatalogo(p.categoria)))];
  const marcas = ['Todas', ...new Set(tabelaProdutos.filter(p => p.marca).map(p => p.marca))];
  const produtosFiltrados = useMemo(
    () => filtrarProdutos(tabelaProdutos, { busca, categoria: categoriaAtiva, marca: marcaAtiva }),
    [busca, categoriaAtiva, marcaAtiva]
  );

  useEffect(() => {
    const params = {};
    if (busca.trim()) params.q = busca.trim();
    if (categoriaAtiva !== 'Todos') params.categoria = categoriaAtiva;
    if (marcaAtiva !== 'Todas') params.marca = marcaAtiva;
    setSearchParams(params, { replace: true });
  }, [busca, categoriaAtiva, marcaAtiva, setSearchParams]);

  const limparFiltros = () => {
    setBusca(''); setCategoriaAtiva('Todos'); setMarcaAtiva('Todas');
    trackEvent('catalog_filter', { filter_type: 'clear', filter_value: 'all' });
  };

  // Função que intercepta o clique do card, adiciona ao app e exibe o alerta
  const handleAdicionarAoCarrinho = (produtoComQtd) => {
    // Executa a função global vinda por props (passando o objeto com a quantidade)
    onAdicionar(produtoComQtd);

    // Ativa a notificação na tela com os dados corretos
    setNotificacao({
      visivel: true,
      texto: `"${produtoComQtd.nome}" (${produtoComQtd.qtd}x) adicionado ao carrinho!`
    });

    // Remove o alerta após 3 segundos
    setTimeout(() => {
      setNotificacao({ visivel: false, texto: '' });
    }, 3000);
  };

  return (
    <div className="loja-layout">
      {/* Alerta Visual (Toast) */}
      {notificacao.visivel && (
        <div className="alerta-carrinho" role="status" aria-live="polite">
          <span className="alerta-icone">🛒</span>
          <p>{notificacao.texto}</p><button type="button" className="alerta-ver-orcamento" onClick={onAbrirCarrinho}>Ver orçamento</button>
        </div>
      )}

      <section className="loja-hero">
        <div className="container">
          <div className="loja-hero-content">
            <span className="loja-badge">Catálogo Profissional</span>
            <h1>Soluções em <span>Tecnologia.</span></h1>
            <p>Busque por nome, modelo, marca ou categoria. O orçamento considera equipamento, infraestrutura e instalação conforme o projeto.</p>
          </div>
        </div>
      </section>

      <div className="loja-container-trabalho container">
        <aside className="loja-sidebar">
          <label className="catalogo-busca">
            <span>Buscar no catálogo</span>
            <input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Ex.: facial, DS-K1T343, fechadura" autoComplete="off" />
          </label>
          <button
            type="button" className="btn-toggle-filtros"
            aria-expanded={filtrosAbertos} aria-controls="filtros-catalogo"
            onClick={() => setFiltrosAbertos((v) => !v)}
          >
            {filtrosAbertos ? 'Ocultar filtros' : 'Filtrar por marca e categoria'}
            {(categoriaAtiva !== 'Todos' || marcaAtiva !== 'Todas') ? ' • ativo' : ''}
          </button>
          <div id="filtros-catalogo" className={`filtros-recolhiveis${filtrosAbertos ? ' abertos' : ''}`}>
          <div className="filtros-header">
            <h3>Filtros</h3>
            <button className="btn-limpar-texto" onClick={limparFiltros}>
              Limpar
            </button>
          </div>

          <div className="loja-filtros-agrupados">
            {marcas.length > 1 && (
              <div className="filtros-secao">
                <span className="filtro-label">Marcas</span>
                <div className="filtros-vertical">
                  {marcas.map(marca => (
                    <button key={marca} className={`btn-filtro-lat ${marcaAtiva === marca ? 'active' : ''}`} aria-pressed={marcaAtiva === marca} onClick={() => { setMarcaAtiva(marca); trackEvent('catalog_filter', { filter_type: 'brand', filter_value: marca }); }}>
                      {marca}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="filtros-secao">
              <span className="filtro-label">Categorias</span>
              <div className="filtros-vertical">
                {categorias.map(cat => (
                  <button key={cat} className={`btn-filtro-lat ${categoriaAtiva === cat ? 'active' : ''}`} aria-pressed={categoriaAtiva === cat} onClick={() => { setCategoriaAtiva(cat); trackEvent('catalog_filter', { filter_type: 'category', filter_value: cat }); }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
          </div>
        </aside>

        <section className="loja-main-content" aria-label="Produtos do catálogo">
          <div className="loja-topbar">
            <span className="resultado-contador">
              Exibindo <strong>{produtosFiltrados.length}</strong> equipamento{produtosFiltrados.length !== 1 ? 's' : ''}
            </span>
            <div className="view-options">
              <button className={`btn-view ${viewMode === 'grid' ? 'active' : ''}`} aria-pressed={viewMode === 'grid'} onClick={() => setViewMode('grid')}>⣿ Grade</button>
              <button className={`btn-view ${viewMode === 'list' ? 'active' : ''}`} aria-pressed={viewMode === 'list'} onClick={() => setViewMode('list')}>☰ Lista</button>
            </div>
          </div>

          <div className={`produtos-wrapper ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
            {produtosFiltrados.length > 0 ? (
              produtosFiltrados.map((item) => (
                <CardProduto 
                  key={item.id} 
                  produto={item} 
                  // Passa a função que gerencia o alerta recebendo os dados com a quantidade do card
                  onAdicionar={(produtoComQtd) => handleAdicionarAoCarrinho(produtoComQtd)} 
                  onVerDetalhes={() => onVerDetalhes(item)} 
                />
              ))
            ) : (
              <div className="loja-vazia">
                <h3>Nenhum resultado encontrado.</h3>
                <p>Não encontramos produtos para esta combinação de filtros.</p>
                <button className="btn-limpar-filtros" onClick={limparFiltros}>Resetar Filtros</button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Loja;