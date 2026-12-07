// src/App.jsx
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import CarrinhoModal from './components/CarrinhoModal';
import ProdutoModal from './components/ProdutoModal';
import Seo from './components/Seo';
import Home from './pages/Home';
import QuemSomos from './pages/QuemSomos';
import Servicos from './pages/Servicos';
import Loja from './pages/Loja';

const CARRINHO_STORAGE_KEY = 'qtech-carrinho';

function carregarCarrinhoSalvo() {
  try {
    const salvo = localStorage.getItem(CARRINHO_STORAGE_KEY);
    if (!salvo) return [];
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.id) : [];
  } catch {
    return [];
  }
}

function App() {
  const [carrinho, setCarrinho] = useState(carregarCarrinhoSalvo);
  const [isCarrinhoAberto, setIsCarrinhoAberto] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CARRINHO_STORAGE_KEY, JSON.stringify(carrinho));
    } catch {
      // Sem espaço no navegador: o orçamento continua na tela, só não é salvo.
    }
  }, [carrinho]);

  const adicionarAoOrçamento = (produto) => {
    const qtdAdicionada = produto.qtd || 1;
    setCarrinho((prev) => {
      const itemExiste = prev.find(item => item.id === produto.id);
      if (itemExiste) {
        return prev.map(item => item.id === produto.id ? { ...item, qtd: item.qtd + qtdAdicionada } : item);
      }
      return [...prev, { ...produto, qtd: qtdAdicionada }];
    });
  };

  const removerDoCarrinho = (id) => setCarrinho(carrinho.filter(item => item.id !== id));

  const alterarQuantidade = (id, delta) => {
    setCarrinho(carrinho.map(item => item.id === id ? { ...item, qtd: Math.max(1, item.qtd + delta) } : item));
  };

  const enviarWhatsApp = () => {
    if (carrinho.length === 0) return;
    const lista = carrinho.map(p => `• ${p.qtd}x ${p.nome}`).join('\n');
    const msg = `Olá QTECH! Gostaria de um orçamento para:\n\n${lista}`;
    window.open(`https://wa.me/5511984489030?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <Router>
      <Seo />
      <div className="App">
        <Header
          itensNoCarrinho={carrinho.reduce((acc, curr) => acc + curr.qtd, 0)}
          onAbrirCarrinho={() => setIsCarrinhoAberto(true)}
        />
        <main className="conteudo-principal">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/loja" element={<Loja onAdicionar={adicionarAoOrçamento} onVerDetalhes={setProdutoSelecionado} />} />
          </Routes>
        </main>
        <Footer />
        <CarrinhoModal
          isOpen={isCarrinhoAberto}
          carrinho={carrinho}
          onClose={() => setIsCarrinhoAberto(false)}
          onRemover={removerDoCarrinho}
          onAlterarQtd={alterarQuantidade}
          onFinalizar={enviarWhatsApp}
        />
        {produtoSelecionado && (
          <ProdutoModal produto={produtoSelecionado} onClose={() => setProdutoSelecionado(null)} onAdicionar={adicionarAoOrçamento} />
        )}
      </div>
    </Router>
  );
}
export default App;