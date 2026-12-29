import './App.css';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CarrinhoModal from './components/CarrinhoModal';
import ProdutoModal from './components/ProdutoModal';
import Seo from './components/Seo';
import WhatsAppFloat from './components/WhatsAppFloat';
import { whatsappUrl, trackEvent } from './lib/conversion';

const Home = lazy(() => import('./pages/Home'));
const QuemSomos = lazy(() => import('./pages/QuemSomos'));
const Servicos = lazy(() => import('./pages/Servicos'));
const ServicoSeo = lazy(() => import('./pages/ServicoSeo'));
const Loja = lazy(() => import('./pages/Loja'));
const NotFound = lazy(() => import('./pages/NotFound'));
const prefetchRotas = () => {
  import('./pages/Servicos'); import('./pages/Loja');
  import('./pages/QuemSomos'); import('./pages/ServicoSeo');
};
const CARRINHO_STORAGE_KEY = 'qtech-carrinho';

function carregarCarrinhoSalvo() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CARRINHO_STORAGE_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.id && Number.isFinite(item.qtd) && item.qtd > 0);
  } catch { return []; }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  const [carrinho, setCarrinho] = useState(carregarCarrinhoSalvo);
  const [isCarrinhoAberto, setIsCarrinhoAberto] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(CARRINHO_STORAGE_KEY, JSON.stringify(carrinho)); } catch {}
  }, [carrinho]);

  useEffect(() => {
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
    const id = idle(prefetchRotas, { timeout: 2500 });
    return () => { if (window.cancelIdleCallback) window.cancelIdleCallback(id); };
  }, []);

  const adicionarAoOrcamento = (produto) => {
    const qtdAdicionada = produto.qtd || 1;
    trackEvent('add_to_quote', { product_id: produto.id, product_name: produto.nome, category: produto.categoria, quantity: qtdAdicionada });
    setCarrinho((prev) => {
      const existe = prev.find((item) => item.id === produto.id);
      return existe
        ? prev.map((item) => item.id === produto.id ? { ...item, qtd: item.qtd + qtdAdicionada } : item)
        : [...prev, { ...produto, qtd: qtdAdicionada }];
    });
  };
  const abrirCarrinho = () => { trackEvent('open_quote', { item_count: carrinho.reduce((a, i) => a + i.qtd, 0) }); setIsCarrinhoAberto(true); };
  const removerDoCarrinho = (id) => setCarrinho((prev) => prev.filter((item) => item.id !== id));
  const alterarQuantidade = (id, delta) => setCarrinho((prev) => prev.map((item) => item.id === id ? { ...item, qtd: Math.max(1, item.qtd + delta) } : item));
  const enviarWhatsApp = () => {
    if (!carrinho.length) return;
    const lista = carrinho.map((p) => `• ${p.qtd}x ${p.nome}`).join('\n');
    trackEvent('send_quote_whatsapp', { item_count: carrinho.reduce((a, i) => a + i.qtd, 0), distinct_items: carrinho.length });
    trackEvent('whatsapp_click', { placement: 'quote_cart' });
    window.open(whatsappUrl(`Olá QTech! Vim pelo catálogo do site e gostaria de um orçamento para:\n\n${lista}`), '_blank', 'noopener,noreferrer');
  };

  return (
    <Router>
      <Seo />
      <ScrollToTop />
      <div className="App">
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <Header itensNoCarrinho={carrinho.reduce((acc, curr) => acc + curr.qtd, 0)} onAbrirCarrinho={abrirCarrinho} />
        <main id="conteudo" className="conteudo-principal">
          <Suspense fallback={<div className="route-loading" role="status" aria-label="Carregando página"><span className="route-skeleton" aria-hidden="true"></span></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/servicos" element={<Servicos />} />
              <Route path="/servicos/:slug" element={<ServicoSeo />} />
              <Route path="/quem-somos" element={<QuemSomos />} />
              <Route path="/loja" element={<Loja onAdicionar={adicionarAoOrcamento} onVerDetalhes={setProdutoSelecionado} onAbrirCarrinho={abrirCarrinho} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloat />
        <CarrinhoModal isOpen={isCarrinhoAberto} carrinho={carrinho} onClose={() => setIsCarrinhoAberto(false)} onRemover={removerDoCarrinho} onAlterarQtd={alterarQuantidade} onFinalizar={enviarWhatsApp} />
        {produtoSelecionado && <ProdutoModal produto={produtoSelecionado} onClose={() => setProdutoSelecionado(null)} onAdicionar={adicionarAoOrcamento} />}
      </div>
    </Router>
  );
}
export default App;
