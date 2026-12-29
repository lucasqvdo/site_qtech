// src/components/ProdutoModal.jsx
import React, { useEffect, useRef, useState } from 'react';
import { whatsappUrl, trackWhatsAppClick } from '../lib/conversion';
import { categoriaCatalogo } from '../lib/catalogo';
import './ProdutoModal.css';

function ProdutoModal({ produto, onClose, onAdicionar }) {
  const [quantidade, setQuantidade] = useState(1);
  const closeRef = useRef(null);
  useEffect(() => {
    if (!produto) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKey); };
  }, [produto, onClose]);
  if (!produto) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="produto-modal-titulo" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Fechar detalhes do produto">&times;</button>
        
        <div className="modal-body">
          <div className="modal-imagem-container">
            {produto.imagem ? (
              <img src={produto.imagem} alt={produto.nome} loading="lazy" decoding="async" width="600" height="450" />
            ) : (
              <span>📷 Sem Imagem</span>
            )}
          </div>

          <div className="modal-info">
            <div className="modal-header-fixo">
              <span className="modal-categoria-badge">{categoriaCatalogo(produto.categoria)}</span>
              <h2 id="produto-modal-titulo" className="modal-titulo">{produto.nome}</h2>
              <span className="modal-marca">Fabricante: <strong>{produto.marca}</strong></span>
            </div>
            
            <div className="modal-scroll-area">
              <p className="modal-desc">{produto.descricao}</p>
              
              {produto.indicado && (
                <div className="modal-indicacao">
                  <strong>🎯 Ideal para:</strong> {produto.indicado}
                </div>
              )}

              {produto.detalhes && produto.detalhes.length > 0 && (
                <div className="modal-detalhes-lista">
                  <h3>Especificações Técnicas</h3>
                  <ul>
                    {produto.detalhes.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <div className="modal-footer-fixo">
              <div className="modal-qty-container">
                <span className="qty-label">Qtd:</span>
                <div className="contador-qty-modal">
                  <button onClick={() => setQuantidade(q => Math.max(1, q - 1))} aria-label="Diminuir quantidade">-</button>
                  <span>{quantidade}</span>
                  <button onClick={() => setQuantidade(q => q + 1)} aria-label="Aumentar quantidade">+</button>
                </div>
              </div>

              <button 
                className="btn-add-modal" 
                onClick={() => { 
                  onAdicionar({ ...produto, qtd: quantidade }); 
                  onClose(); 
                }}
              >
                + Adicionar ao Orçamento
              </button>
              <a className="btn-whatsapp-produto" href={whatsappUrl(`Olá, vim pelo catálogo da QTech e quero orçamento deste equipamento instalado: ${quantidade}x ${produto.nome}. Pode me ajudar?`)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ placement: 'product_modal', service: categoriaCatalogo(produto.categoria) })}>Pedir instalado no WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProdutoModal;