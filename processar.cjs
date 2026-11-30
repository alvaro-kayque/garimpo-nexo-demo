function processar(registros) {
  if (!Array.isArray(registros)) {
    throw new TypeError('A entrada precisa ser uma lista de produtos.');
  }

  const texto = (valor) => typeof valor === 'string' ? valor.trim() : '';
  const produtos = new Map();
  const descartes = [];

  for (const [indice, registro] of registros.entries()) {
    const id = texto(registro?.id).toUpperCase();
    const titulo = texto(registro?.titulo);
    const categoria = texto(registro?.categoria);
    const precoCentavos = registro?.precoCentavos;
    const linha = indice + 1;

    if (!id || !titulo || !categoria || !Number.isSafeInteger(precoCentavos) || precoCentavos <= 0) {
      descartes.push({ linha, id, motivo: 'registro inválido' });
      continue;
    }

    if (produtos.has(id)) {
      descartes.push({ linha, id, motivo: 'ID duplicado' });
      continue;
    }

    produtos.set(id, { id, titulo, categoria, precoCentavos });
  }

  return {
    resumo: {
      recebidos: registros.length,
      aceitos: produtos.size,
      descartados: descartes.length,
    },
    produtos: [...produtos.values()],
    descartes,
  };
}

module.exports = { processar };
