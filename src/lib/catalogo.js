export function normalizarTexto(valor = '') {
  return String(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const categoriasEquivalentes = {
  acesso: 'Controle de Acesso',
  alarme: 'Alarmes'
};

export function categoriaCatalogo(categoria = '') {
  return categoriasEquivalentes[normalizarTexto(categoria)] || categoria;
}

export function filtrarProdutos(produtos, { busca = '', categoria = 'Todos', marca = 'Todas' } = {}) {
  const termos = normalizarTexto(busca).split(/\s+/).filter(Boolean);
  return produtos.filter((produto) => {
    const categoriaProduto = categoriaCatalogo(produto.categoria);
    if (categoria !== 'Todos' && categoriaProduto !== categoria) return false;
    if (marca !== 'Todas' && produto.marca !== marca) return false;
    if (!termos.length) return true;
    const texto = normalizarTexto([
      produto.nome,
      produto.marca,
      categoriaProduto,
      produto.descricao,
      produto.indicado,
      ...(produto.detalhes || [])
    ].join(' '));
    return termos.every((termo) => texto.includes(termo));
  });
}
