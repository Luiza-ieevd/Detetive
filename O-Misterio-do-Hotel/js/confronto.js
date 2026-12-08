// Sistema de confrontos do Hotel Belladonna.
// As situações e respostas são cadastradas a partir do roteiro confirmado.
// Este módulo não cria acusações nem determina culpados por conta própria.

const confrontos = new Map();
const confrontosResolvidos = new Map();

function listaValida(valor) {
  return Array.isArray(valor)
    ? [...new Set(valor.filter(item => typeof item === 'string' && item.trim()).map(item => item.trim()))]
    : [];
}

export function reiniciar() {
  // Os confrontos são cadastrados pelo roteiro ao iniciar cada partida.
  confrontos.clear();
  confrontosResolvidos.clear();
}

export function registrarConfronto(confronto) {
  if (!confronto || typeof confronto !== 'object') {
    throw new Error('O confronto precisa ser um objeto.');
  }

  const { id, personagem, texto, evidenciaId, resposta } = confronto;
  if (![id, personagem, texto, evidenciaId, resposta].every(
    valor => typeof valor === 'string' && valor.trim()
  )) {
    throw new Error('O confronto precisa de id, personagem, texto, evidência e resposta.');
  }

  const idNormalizado = id.trim();
  if (confrontos.has(idNormalizado)) {
    throw new Error(`O confronto "${idNormalizado}" já está cadastrado.`);
  }

  const registro = Object.freeze({
    ...confronto,
    id: idNormalizado,
    personagem: personagem.trim(),
    texto: texto.trim(),
    evidenciaId: evidenciaId.trim(),
    resposta: resposta.trim(),
    requerPistas: listaValida(confronto.requerPistas),
    requerDeducoes: listaValida(confronto.requerDeducoes),
    registro: confronto.registro && typeof confronto.registro === 'object'
      ? Object.freeze({ ...confronto.registro })
      : null
  });

  confrontos.set(registro.id, registro);
  return registro;
}

function verificarRequisitos(confronto, contexto = {}) {
  const pistas = new Set(listaValida(contexto.pistas));
  const deducoes = new Set(listaValida(contexto.deducoes));
  return [
    ...confronto.requerPistas.filter(id => !pistas.has(id)).map(id => ({ tipo: 'pista', id })),
    ...confronto.requerDeducoes.filter(id => !deducoes.has(id)).map(id => ({ tipo: 'deducao', id }))
  ];
}

export function listarConfrontos(personagem, contexto = {}) {
  return [...confrontos.values()]
    .filter(item => !personagem || item.personagem === personagem)
    .map(item => {
      const faltantes = verificarRequisitos(item, contexto);
      return {
        id: item.id,
        personagem: item.personagem,
        texto: item.texto,
        evidenciaId: item.evidenciaId,
        desbloqueado: faltantes.length === 0,
        resolvido: confrontosResolvidos.has(item.id),
        faltantes
      };
    });
}

export function confrontar(id, evidenciaId, contexto = {}) {
  const confronto = confrontos.get(id);
  if (!confronto) {
    return { sucesso: false, motivo: 'confronto-inexistente', mensagem: 'Esse confronto não está cadastrado.' };
  }

  const anterior = confrontosResolvidos.get(id);
  if (anterior) return { sucesso: true, repetido: true, ...anterior };

  const faltantes = verificarRequisitos(confronto, contexto);
  if (faltantes.length) {
    return {
      sucesso: false,
      motivo: 'requisitos-nao-atendidos',
      faltantes,
      mensagem: 'Ainda faltam informações para sustentar esse confronto.'
    };
  }

  if (evidenciaId !== confronto.evidenciaId) {
    return {
      sucesso: false,
      motivo: 'evidencia-incorreta',
      mensagem: 'Essa evidência não sustenta esta acusação. Revise o caderno antes de insistir.'
    };
  }

  const resultado = {
    resposta: confronto.resposta,
    registro: confronto.registro
  };
  confrontosResolvidos.set(id, resultado);
  return { sucesso: true, repetido: false, ...resultado };
}

export function obterConfronto(id) {
  return confrontos.get(id) || null;
}
