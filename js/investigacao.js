// Sistema de investigação do Hotel Belladonna.
// As relações entre pistas ficam declaradas separadamente para não inventar deduções
// antes de a cronologia e o roteiro final estarem confirmados.

const pistas = new Map();
const deducoes = new Map();
const relacoes = [];

export function reiniciar() {
  pistas.clear();
  deducoes.clear();
  // As regras também são cadastradas pelo roteiro ao iniciar uma nova partida.
  // Limpá-las evita carregar relações antigas de uma execução anterior.
  relacoes.length = 0;
}

export function registrar(pista) {
  if (!pista || typeof pista !== 'object' ||
      typeof pista.id !== 'string' || !pista.id.trim()) {
    throw new Error('Toda pista precisa de um identificador válido.');
  }
  const id = pista.id.trim();
  if (pistas.has(id)) return { nova: false, pista: pistas.get(id) };
  const registro = Object.freeze({ ...pista, id, registradaEm: Date.now() });
  pistas.set(registro.id, registro);
  return { nova: true, pista: registro };
}

export function temPista(id) {
  return pistas.has(id);
}

export function temPistas(ids = []) {
  return ids.every(id => pistas.has(id));
}

export function listar() {
  return [...pistas.values()];
}

export function listarDeducoes() {
  return [...deducoes.values()];
}

export function obterPista(id) {
  return pistas.get(id) || null;
}

export function registrarDeducao(deducao) {
  if (!deducao || typeof deducao !== 'object' ||
      typeof deducao.id !== 'string' || !deducao.id.trim()) {
    throw new Error('Toda dedução precisa de um identificador válido.');
  }
  const id = deducao.id.trim();
  if (deducoes.has(id)) return { nova: false, deducao: deducoes.get(id) };
  const registro = Object.freeze({ ...deducao, id, registradaEm: Date.now() });
  deducoes.set(registro.id, registro);
  return { nova: true, deducao: registro };
}

export function combinar(idA, idB) {
  if (!idA || !idB || idA === idB) {
    return { novaDedução: false, mensagem: 'Escolha duas pistas diferentes.' };
  }
  if (!pistas.has(idA) || !pistas.has(idB)) {
    return { novaDedução: false, mensagem: 'Uma das pistas ainda não foi descoberta.' };
  }
  const regra = relacoes.find(item =>
    (item.pistas.includes(idA) && item.pistas.includes(idB))
  );
  if (!regra) {
    return {
      novaDedução: false,
      mensagem: 'Ainda não há uma relação confirmada entre essas duas informações. Continue investigando.'
    };
  }
  const resultado = registrarDeducao(regra.deducao);
  return {
    novaDedução: resultado.nova,
    deducao: resultado.deducao,
    mensagem: resultado.nova ? 'Nova dedução registrada.' : 'Essa dedução já consta no caderno.'
  };
}

export function adicionarRelacao(regra) {
  if (!regra || !Array.isArray(regra.pistas) || regra.pistas.length !== 2 ||
      !regra.pistas.every(id => typeof id === 'string' && id.trim()) ||
      regra.pistas[0].trim() === regra.pistas[1].trim() ||
      !regra.deducao || typeof regra.deducao !== 'object' ||
      typeof regra.deducao.id !== 'string' || !regra.deducao.id.trim()) {
    throw new Error('Uma relação precisa de duas pistas diferentes e uma dedução identificada.');
  }

  const pistasNormalizadas = regra.pistas.map(id => id.trim());
  const chave = [...pistasNormalizadas].sort().join('|');
  const jaExiste = relacoes.some(item =>
    [...item.pistas].sort().join('|') === chave
  );
  if (jaExiste) return false;

  relacoes.push({
    ...regra,
    pistas: pistasNormalizadas,
    deducao: { ...regra.deducao, id: regra.deducao.id.trim() }
  });
  return true;
}
