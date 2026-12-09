// Motor de interrogatórios do Hotel Belladonna.
// O módulo não contém falas ou acusações inventadas: o roteiro fornece as perguntas,
// os requisitos e as respostas por meio de registrarPergunta().

const perguntas = new Map();
const perguntasRespondidas = new Map();

function normalizarLista(valor) {
  return Array.isArray(valor) ? [...new Set(valor.filter(item => typeof item === 'string' && item.trim()))] : [];
}

export function reiniciar() {
  // O roteiro registra novamente as perguntas a cada nova partida.
  perguntas.clear();
  perguntasRespondidas.clear();
}

export function registrarPergunta(pergunta) {
  if (!pergunta || typeof pergunta !== 'object') {
    throw new Error('A pergunta precisa ser um objeto.');
  }

  const { id, personagem, texto, resposta } = pergunta;
  if (![id, personagem, texto, resposta].every(valor => typeof valor === 'string' && valor.trim())) {
    throw new Error('A pergunta precisa de id, personagem, texto e resposta.');
  }
  const idNormalizado = id.trim();
  if (perguntas.has(idNormalizado)) {
    throw new Error(`A pergunta "${idNormalizado}" já está cadastrada.`);
  }

  const registro = Object.freeze({
    ...pergunta,
    id: idNormalizado,
    personagem: personagem.trim(),
    texto: texto.trim(),
    resposta: resposta.trim(),
    requerPistas: normalizarLista(pergunta.requerPistas),
    requerDeducoes: normalizarLista(pergunta.requerDeducoes),
    categoria: pergunta.categoria || 'pergunta'
  });

  perguntas.set(registro.id, registro);
  return registro;
}

export function listarPerguntas(personagem, contexto = {}) {
  const pistas = new Set(normalizarLista(contexto.pistas));
  const deducoes = new Set(normalizarLista(contexto.deducoes));

  return [...perguntas.values()]
    .filter(item => !personagem || item.personagem === personagem)
    .map(item => {
      const bloqueadaPor = [
        ...item.requerPistas.filter(id => !pistas.has(id)).map(id => ({ tipo: 'pista', id })),
        ...item.requerDeducoes.filter(id => !deducoes.has(id)).map(id => ({ tipo: 'deducao', id }))
      ];
      return {
        id: item.id,
        personagem: item.personagem,
        texto: item.texto,
        categoria: item.categoria,
        desbloqueada: bloqueadaPor.length === 0,
        respondida: perguntasRespondidas.has(item.id),
        bloqueadaPor
      };
    });
}

export function perguntar(id, contexto = {}) {
  const pergunta = perguntas.get(id);
  if (!pergunta) {
    return { sucesso: false, motivo: 'pergunta-inexistente', mensagem: 'Essa pergunta não está cadastrada.' };
  }

  const jaRespondida = perguntasRespondidas.get(id);
  if (jaRespondida) {
    return { sucesso: true, repetida: true, ...jaRespondida };
  }

  const pistas = new Set(normalizarLista(contexto.pistas));
  const deducoes = new Set(normalizarLista(contexto.deducoes));
  const faltantes = [
    ...pergunta.requerPistas.filter(chave => !pistas.has(chave)).map(chave => ({ tipo: 'pista', id: chave })),
    ...pergunta.requerDeducoes.filter(chave => !deducoes.has(chave)).map(chave => ({ tipo: 'deducao', id: chave }))
  ];

  if (faltantes.length) {
    return {
      sucesso: false,
      motivo: 'requisitos-nao-atendidos',
      faltantes,
      mensagem: 'Ainda faltam informações para fazer essa pergunta.'
    };
  }

  const resultado = {
    resposta: pergunta.resposta,
    categoria: pergunta.categoria,
    registro: pergunta.registro || null
  };
  perguntasRespondidas.set(id, resultado);

  return { sucesso: true, repetida: false, ...resultado };
}

export function obterPergunta(id) {
  return perguntas.get(id) || null;
}
