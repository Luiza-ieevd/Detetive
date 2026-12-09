// Sistema de acusação e encerramentos do Hotel Belladonna.
// Os culpados, requisitos e textos finais são fornecidos pelo roteiro confirmado.

let configuracao = null;
let tentativa = 0;
let concluido = false;

function validarCandidatos(candidatos) {
  if (!Array.isArray(candidatos) || candidatos.length < 2) {
    throw new Error('Cadastre ao menos dois suspeitos.');
  }
  const ids = new Set();
  return candidatos.map(item => {
    if (!item || typeof item.id !== 'string' || !item.id.trim() ||
        typeof item.nome !== 'string' || !item.nome.trim()) {
      throw new Error('Cada suspeito precisa de identificador e nome.');
    }
    const id = item.id.trim();
    if (ids.has(id)) throw new Error('Há identificadores de suspeitos duplicados.');
    ids.add(id);
    return Object.freeze({ ...item, id, nome: item.nome.trim() });
  });
}

function validarSlides(slides) {
  if (!Array.isArray(slides) || !slides.length) {
    throw new Error('O encerramento precisa de ao menos um quadro.');
  }
  return slides.map((slide, indice) => {
    if (!slide || typeof slide.titulo !== 'string' || !slide.titulo.trim() ||
        typeof slide.texto !== 'string' || !slide.texto.trim()) {
      throw new Error(`O quadro ${indice + 1} precisa de título e texto.`);
    }
    return Object.freeze({ ...slide, titulo: slide.titulo.trim(), texto: slide.texto.trim() });
  });
}

export function configurar(dados) {
  if (!dados || typeof dados !== 'object') throw new Error('A configuração do desfecho é inválida.');
  const candidatos = validarCandidatos(dados.candidatos);
  const culpados = Array.isArray(dados.culpadosCorretos)
    ? [...new Set(dados.culpadosCorretos.filter(id => typeof id === 'string').map(id => id.trim()).filter(Boolean))]
    : [];
  if (!culpados.length || culpados.some(id => !candidatos.some(item => item.id === id))) {
    throw new Error('Informe os identificadores corretos entre os suspeitos cadastrados.');
  }
  const slides = validarSlides(dados.slidesVitoria);
  if (!dados.mensagemErro || typeof dados.mensagemErro !== 'string') {
    throw new Error('Defina a mensagem para uma acusação incorreta.');
  }
  configuracao = Object.freeze({
    candidatos,
    culpadosCorretos: Object.freeze(culpados),
    requerDeducoes: Object.freeze(Array.isArray(dados.requerDeducoes) ? [...dados.requerDeducoes] : []),
    mensagemErro: dados.mensagemErro,
    slidesVitoria: Object.freeze(slides),
    slidesErro: Object.freeze(Array.isArray(dados.slidesErro) ? dados.slidesErro.map(item => Object.freeze({ ...item })) : [])
  });
  tentativa = 0;
  concluido = false;
  return obterConfiguracaoPublica();
}

export function obterConfiguracaoPublica() {
  if (!configuracao) return null;
  return {
    candidatos: configuracao.candidatos.map(({ id, nome, retrato, descricao }) => ({ id, nome, retrato: retrato || '', descricao: descricao || '' })),
    requerDeducoes: [...configuracao.requerDeducoes]
  };
}

export function avaliarAcusacao(selecionados, contexto = {}) {
  if (!configuracao) {
    return { sucesso: false, motivo: 'nao-configurado', mensagem: 'A acusação final ainda não foi configurada.' };
  }
  if (concluido) {
    return { sucesso: true, motivo: 'ja-concluido', slides: configuracao.slidesVitoria };
  }
  const escolha = [...new Set(Array.isArray(selecionados) ? selecionados.filter(id => typeof id === 'string') : [])].sort();
  if (!escolha.length) {
    return { sucesso: false, motivo: 'sem-selecao', mensagem: 'Selecione ao menos um suspeito.' };
  }
  if (escolha.some(id => !configuracao.candidatos.some(item => item.id === id))) {
    return { sucesso: false, motivo: 'suspeito-invalido', mensagem: 'A seleção contém um suspeito inválido.' };
  }
  const deducoes = new Set(Array.isArray(contexto.deducoes) ? contexto.deducoes : []);
  const faltantes = configuracao.requerDeducoes.filter(id => !deducoes.has(id));
  if (faltantes.length) {
    return { sucesso: false, motivo: 'deducoes-pendentes', faltantes, mensagem: 'Ainda faltam deduções para sustentar a acusação.' };
  }
  tentativa += 1;
  const corretos = [...configuracao.culpadosCorretos].sort();
  const acertou = escolha.length === corretos.length && escolha.every((id, indice) => id === corretos[indice]);
  if (!acertou) {
    return {
      sucesso: false,
      motivo: 'acusacao-incorreta',
      tentativa,
      mensagem: configuracao.mensagemErro,
      slides: configuracao.slidesErro,
      restaurarCheckpoint: true
    };
  }
  concluido = true;
  return { sucesso: true, motivo: 'acusacao-correta', tentativa, slides: configuracao.slidesVitoria };
}

export function reiniciarTentativas() {
  tentativa = 0;
  concluido = false;
}

export function estado() {
  return { configurado: Boolean(configuracao), tentativa, concluido };
}
