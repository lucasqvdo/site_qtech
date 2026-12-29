// src/components/CarrinhoModal.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';
import './CarrinhoModal.css';

function CarrinhoModal({ isOpen, carrinho, onClose, onRemover, onAlterarQtd, onFinalizar }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKey); };
  }, [isOpen, onClose]);
  if (!isOpen) return null;

  const totalItens = carrinho.reduce((acc, item) => acc + item.qtd, 0);

  return (
    <>
      {/* Overlay: escurece o fundo e fecha ao clicar fora */}
      <div 
        className="carrinho-overlay active" 
        onClick={onClose} 
      />

      {/* Gaveta Lateral */}
      <aside className="carrinho-drawer open" role="dialog" aria-modal="true" aria-labelledby="carrinho-titulo">
        <div className="carrinho-header">
          <h2 id="carrinho-titulo">Meu Orçamento</h2>
          <button ref={closeRef} className="btn-fechar-gaveta" onClick={onClose} aria-label="Fechar orçamento">&times;</button>
        </div>

        <div className="carrinho-corpo">
          {carrinho.length === 0 ? (
            <div className="carrinho-vazio">
              <span className="icon-vazio">🛒</span>
              <p>Seu orçamento ainda está vazio.</p>
              <p className="carrinho-vazio-ajuda">Chame no WhatsApp ou escolha equipamentos no catálogo.</p>
              <a
                className="btn-whatsapp-vazio"
                href={whatsappUrl('Olá, vim pelo site da QTech e quero um orçamento de segurança eletrônica. Pode me ajudar?')}
                target="_blank" rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ placement: 'quote_empty' })}
              >Pedir orçamento no WhatsApp</a>
              <Link className="btn-continuar" to="/loja" onClick={onClose}>Ver catálogo</Link>
            </div>
          ) : (
            <div className="carrinho-lista">
              {carrinho.map((item) => (
                <div key={item.id} className="carrinho-item">
                  <div className="item-img-box">
                    <img src={item.imagem} alt={item.nome} loading="lazy" decoding="async" width="80" height="80" />
                  </div>
                  
                  <div className="item-info">
                    <h4>{item.nome}</h4>
                    <span className="item-categoria">{item.categoria}</span>
                    
                    <div className="item-controles">
                      <div className="mini-seletor-qtd">
                        <button onClick={() => onAlterarQtd(item.id, -1)} aria-label={`Diminuir quantidade de ${item.nome}`}>-</button>
                        <span>{item.qtd}</span>
                        <button onClick={() => onAlterarQtd(item.id, 1)} aria-label={`Aumentar quantidade de ${item.nome}`}>+</button>
                      </div>
                      
                      <button className="btn-remover-item" onClick={() => onRemover(item.id)}>
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {carrinho.length > 0 && (
          <div className="carrinho-footer">
            <div className="resumo-linha">
              <span>Total de itens:</span>
              <strong>{totalItens} unid.</strong>
            </div>
            
            <button className="btn-whatsapp-final" onClick={onFinalizar}>
              Solicitar Orçamento via WhatsApp
            </button>
            
            <p className="aviso-footer">
              Você será redirecionado para o WhatsApp com a sua lista.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

export default CarrinhoModal;