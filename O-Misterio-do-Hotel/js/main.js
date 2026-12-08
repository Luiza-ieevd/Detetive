import { dialogos, obterDialogosDaCena } from './dialogos.js';
import * as investigacao from './investigacao.js';
import * as interrogatorio from './interrogatorio.js';
import * as confronto from './confronto.js';
import * as desfecho from './desfecho.js';
import * as quadro from './quadro-investigacao.js';

const elementos = {
  menu: document.querySelector('#menu-screen'),
  jogo: document.querySelector('#game-screen'),
  cinematic: document.querySelector('#cinematic-screen'),
  cinematicImagem: document.querySelector('#cinematic-image'),
  cinematicTitulo: document.querySelector('#cinematic-title'),
  cinematicDescricao: document.querySelector('#cinematic-description'),
  cinematicKicker: document.querySelector('#cinematic-kicker'),
  cinematicProgresso: document.querySelector('#cinematic-progress'),
  cinematicPular: document.querySelector('#cinematic-skip'),
  entrar: document.querySelector('#enter-button'),
  voltarMenu: document.querySelector('#back-menu'),
  nomeLocal: document.querySelector('#location-name'),
  cena: document.querySelector('#scene'),
  placeholder: document.querySelector('#scene-placeholder'),
  personagem: document.querySelector('#character-sprite'),
  nomeFalante: document.querySelector('#speaker-name'),
  texto: document.querySelector('#dialogue-text'),
  continuar: document.querySelector('#next-dialogue'),
  navegacao: document.querySelector('#scene-navigation'),
  objetivo: document.querySelector('#objective-text'),
  acoes: document.querySelector('#scene-actions'),
  cartaoDialogo: document.querySelector('.dialogue-card'),
  areaDialogo: document.querySelector('#dialogue-area'),
  painelExploracao: document.querySelector('#exploration-panel'),
  nomePainel: document.querySelector('#panel-location-name'),
  etiquetaCena: document.querySelector('#scene-location-tag'),
  modo: document.querySelector('#mode-label'),
  pausar: document.querySelector('#pause-button'),
  overlayPausa: document.querySelector('#pause-overlay'),
  continuarPausa: document.querySelector('#resume-button'),
  menuPausa: document.querySelector('#pause-menu-button'),
  fecharDialogo: document.querySelector('#close-dialogue'),
  abrirCaderno: document.querySelector('#notebook-open'),
  caderno: document.querySelector('#notebook-overlay'),
  fecharCaderno: document.querySelector('#notebook-close'),
  conteudoCaderno: document.querySelector('#notebook-content'),
  pistaA: document.querySelector('#notebook-clue-a'),
  pistaB: document.querySelector('#notebook-clue-b'),
  analisarPistas: document.querySelector('#notebook-analyze'),
  retornoAnalise: document.querySelector('#notebook-feedback'),
  acusacao: document.querySelector('#culprit-overlay'),
  listaSuspeitos: document.querySelector('#culprit-list'),
  retornoAcusacao: document.querySelector('#culprit-feedback'),
  confirmarAcusacao: document.querySelector('#culprit-confirm'),
  tentarNovamente: document.querySelector('#culprit-retry'),
  fecharAcusacao: document.querySelector('#culprit-close'),
  encerramento: document.querySelector('#ending-overlay'),
  encerramentoKicker: document.querySelector('#ending-kicker'),
  encerramentoTitulo: document.querySelector('#ending-title'),
  encerramentoTexto: document.querySelector('#ending-text'),
  encerramentoProgresso: document.querySelector('#ending-progress'),
  encerramentoContinuar: document.querySelector('#ending-next'),
  creditos: document.querySelector('#credits-screen'),
  creditosMenu: document.querySelector('#credits-menu'),
  creditosReiniciar: document.querySelector('#credits-restart')
};

const cenarios = {
  recepcao: {
    nome: 'Recepção',
    imagem: 'assets/cenarios/terreo/recepcao.png',
    fundo: 'linear-gradient(135deg, rgba(30,25,25,.35), rgba(12,12,15,.82)), linear-gradient(115deg, #4b3b32, #211c20 58%, #111216)',
    descricao: 'O investigador acaba de chegar ao Hotel Belladonna. A chuva bate contra as janelas altas e o saguão parece mais silencioso do que deveria para uma noite com tantos hóspedes. A recepcionista está atrás do balcão, organizando alguns registros.',
    acessos: ['salao', 'jardim', 'corredor-servico'],
    andar: 'terreo'
  },
  salao: {
    nome: 'Salão de baile',
    imagem: 'assets/cenarios/terreo/salao-baile.png',
    descricao: 'O salão está preparado para a apresentação da noite. Mesas alinhadas, instrumentos no palco e funcionários terminando os últimos detalhes. Margaret e Camilo estão por perto.',
    acessos: ['recepcao', 'bar'],
    andar: 'terreo'
  },
  bar: {
    nome: 'Bar',
    imagem: 'assets/cenarios/terreo/bar.png',
    descricao: 'O bar fica ao lado do salão. Entre copos, garrafas e pedidos anotados às pressas, Sullivan parece conhecer o ritmo da casa de olhos fechados. Thomas passa por ali levando uma bandeja.',
    acessos: ['salao'],
    andar: 'terreo'
  },
  'corredor-servico': {
    nome: 'Corredor de serviço',
    imagem: 'assets/cenarios/terreo/corredor-funcionarios.png',
    descricao: 'Longe dos olhos dos hóspedes, o corredor de serviço liga os espaços reservados à equipe. Há caixas encostadas na parede e passos apressados vindo de algum cômodo próximo.',
    acessos: ['recepcao', 'cozinha', 'sala-funcionarios'],
    andar: 'terreo'
  },
  cozinha: {
    nome: 'Cozinha',
    imagem: 'assets/cenarios/terreo/cozinha.png',
    fundo: 'radial-gradient(ellipse at 72% 18%, rgba(238,169,91,.28), transparent 24%), linear-gradient(180deg, transparent 0 58%, rgba(12,10,10,.78) 59% 100%), repeating-linear-gradient(0deg, rgba(220,190,150,.08) 0 1px, transparent 1px 54px), repeating-linear-gradient(90deg, rgba(220,190,150,.06) 0 1px, transparent 1px 72px), linear-gradient(115deg, #79563a 0%, #493326 42%, #292020 72%, #111216 100%)',
    descricao: 'A cozinha está quente e movimentada. Snevak supervisiona o preparo dos últimos pedidos e não parece gostar de visitas no meio do expediente.',
    acessos: ['corredor-servico'],
    andar: 'terreo'
  },
  'sala-funcionarios': {
    nome: 'Sala dos funcionários',
    imagem: 'assets/cenarios/terreo/sala-funcionarios.png',
    descricao: 'A sala dos funcionários oferece um raro momento de descanso longe do salão. Matteo está ali, conferindo algumas anotações antes de voltar ao trabalho.',
    acessos: ['corredor-servico'],
    andar: 'terreo'
  },
  jardim: {
    nome: 'Jardim',
    imagem: 'assets/cenarios/exterior/jardim.png',
    descricao: 'A chuva transformou o jardim em um lugar quase deserto. As luzes do hotel refletem nas pedras molhadas, e o jardineiro parece estar verificando se o temporal danificou alguma coisa.',
    acessos: ['recepcao'],
    andar: 'terreo'
  },
  elevador: {
    nome: 'Elevador',
    imagem: 'assets/cenarios/andar-superior/elevador.png',
    descricao: 'O elevador antigo range discretamente quando as portas se abrem. Ele dá acesso ao andar superior do hotel.',
    acessos: ['recepcao'],
    andar: 'transicao'
  },
  'corredor-superior': {
    nome: 'Corredor do andar superior',
    imagem: 'assets/cenarios/andar-superior/corredor.png',
    descricao: 'O andar superior é mais silencioso. As portas dos quartos se alinham pelo corredor, e a iluminação amarelada deixa o lugar com uma aparência acolhedora, embora um pouco melancólica.',
    acessos: ['elevador', 'quarto-investigacao'],
    andar: 'superior'
  },
  'quarto-investigacao': {
    nome: 'Quarto do investigador',
    imagem: 'assets/cenarios/andar-superior/quarto.png',
    descricao: 'O hotel reservou um quarto para o investigador. Depois da viagem e de conhecer os ambientes, finalmente há um lugar para descansar. A noite parece tranquila por enquanto.',
    acessos: ['corredor-superior'],
    andar: 'superior'
  },
  'quarto-camilo': {
    nome: 'Quarto de Camilo',
    imagem: 'assets/cenarios/andar-superior/quartocamilo.png',
    descricao: 'O investigador desperta com a movimentação incomum no corredor. No quarto de Camilo, a noite terminou de uma maneira terrível: o músico foi encontrado morto. A partir deste momento, cada pessoa no hotel pode ter algo importante a contar — ou algo a esconder.',
    acessos: ['corredor-superior'],
    andar: 'crime'
  }
};


const evidenciasDoCaso = [
  {
    id: 'bilhete-camilo', cena: 'quarto-camilo', acao: 'Examinar o bilhete escondido',
    titulo: 'Bilhete de Camilo', categoria: 'Documento',
    descricao: 'Um bilhete dobrado atrás da cômoda: “M. — conferi os lançamentos. Não vou encobrir isso. Depois da apresentação, no meu quarto. Traga o livro original.” A letra é de Camilo. A inicial pode corresponder a mais de uma pessoa.',
    origem: 'Quarto de Camilo'
  },
  {
    id: 'registro-chave', cena: 'recepcao', acao: 'Conferir o registro das chaves',
    titulo: 'Registro da chave-mestra', categoria: 'Registro de acesso',
    descricao: 'A cópia do livro de chaves mostra que Matteo retirou a chave-mestra sob a justificativa de uma inspeção de rotina. O horário foi anotado, mas a devolução está sem assinatura. Jaqueline confirma que o procedimento correto exigia duas rubricas.',
    origem: 'Recepção'
  },
  {
    id: 'livro-caixa', cena: 'sala-funcionarios', acao: 'Examinar o livro de despesas',
    titulo: 'Lançamentos adulterados', categoria: 'Documento financeiro',
    descricao: 'O livro de despesas registra reposições de objetos que nunca chegaram ao estoque. As autorizações aparecem sob as iniciais M. e foram lançadas como manutenção. Os valores coincidem com reclamações antigas de hóspedes sobre pertences desaparecidos.',
    origem: 'Sala dos funcionários'
  },
  {
    id: 'registro-limpeza', cena: 'corredor-servico', acao: 'Verificar a folha de limpeza',
    titulo: 'Folha de serviço do corredor', categoria: 'Linha do tempo',
    descricao: 'A folha assinada por Donna indica que o corredor superior estava limpo antes da meia-noite. Depois disso, alguém passou pela área de serviço sem registrar a circulação. A anotação ajuda a separar os horários de rotina do movimento extraordinário.',
    origem: 'Corredor de serviço'
  },
  {
    id: 'barro-jardim', cena: 'jardim', acao: 'Examinar a passagem lateral',
    titulo: 'Barro da passagem lateral', categoria: 'Vestígio',
    descricao: 'A passagem lateral do jardim está marcada por pegadas recentes. O barro escuro é igual ao encontrado junto à escada de serviço do andar superior. Jassir explica que aquela passagem costuma ser usada por funcionários que querem evitar o saguão.',
    origem: 'Jardim'
  },
  {
    id: 'relato-thomas', cena: 'bar', acao: 'Reconstituir o movimento do bar',
    titulo: 'Relato sobre a pasta de documentos', categoria: 'Testemunho',
    descricao: 'Ao rever o movimento da noite, Thomas recorda ter visto Matteo levando uma pasta rígida em direção ao corredor de serviço, embora tivesse dito que encerraria o expediente no térreo. Sullivan confirma que Matteo não voltou ao bar naquela parte da noite.',
    origem: 'Bar'
  }
];
const deducoesFinais = [
  { id: 'deducao-motivo-financeiro', titulo: 'O motivo: os desvios do caixa', categoria: 'Conclusão investigativa', descricao: 'Os lançamentos falsos mostram que alguém usava a rotina administrativa para encobrir o desaparecimento de objetos dos hóspedes. O bilhete de Camilo indica que ele descobriu a fraude e exigiu a apresentação do livro original.', origem: 'Bilhete de Camilo + livro de despesas' },
  { id: 'deducao-acesso-matteo', titulo: 'O acesso: a chave sem devolução', categoria: 'Conclusão investigativa', descricao: 'O registro incompleto da chave-mestra, somado à circulação fora da rotina, demonstra que Matteo teve oportunidade de chegar ao quarto sem chamar a atenção dos hóspedes. O acesso, isoladamente, não prova autoria; precisa ser lido com o motivo e os demais vestígios.', origem: 'Registro da chave + folha de serviço + relato de Thomas' },
  { id: 'deducao-rota-jardim', titulo: 'A rota: a passagem lateral', categoria: 'Conclusão investigativa', descricao: 'O barro da passagem lateral coincide com o vestígio na escada de serviço. Isso explica como alguém poderia evitar a recepção depois de subir ao andar dos quartos. O caminho confirma a movimentação, não a identidade de quem o percorreu.', origem: 'Barro do jardim + registros de circulação' }
];
let roteiroInteracoesRegistrado = false;
const deducoesObrigatorias = [
  'relacao-envolvidos-danni-donna',
  'relacao-envolvidos-jaqueline-matteo',
  'relacao-envolvidos-camilo-margaret',
  'relacao-envolvidos-jassir-snevak',
  'relacao-envolvidos-sullivan-thomas',
  'deducao-motivo-financeiro',
  'deducao-acesso-matteo',
  'deducao-rota-jardim'
];
function configurarRoteiroFinal() {
  desfecho.configurar({
    candidatos: [
      ['jaqueline','Jaqueline'],['margaret','Margaret'],['sullivan','Sullivan'],['thomas','Thomas'],
      ['danni','Danni'],['donna','Donna'],['snevak','Snevak'],['matteo','Matteo'],['jassir','Jassir'],['camilo','Camilo']
    ].map(([id,nome]) => ({ id, nome })),
    culpadosCorretos: ['matteo'],
    requerDeducoes: deducoesObrigatorias,
    mensagemErro: 'A acusação não se sustenta. Uma das peças da linha do tempo contradiz sua hipótese. Releia as deduções e tente novamente.',
    slidesErro: [
      { kicker: 'ACUSAÇÃO INCONSISTENTE', titulo: 'Ainda há uma contradição', texto: 'A pessoa escolhida não reúne motivo, acesso e ligação com os documentos. O investigador decide não insistir sem rever os registros.' }
    ],
    slidesVitoria: [
      {
        kicker: 'HOTEL BELLADONNA · A VERDADE',
        titulo: 'O peso das provas',
        texto: 'O investigador reúne o bilhete de Camilo, o livro de despesas e o registro da chave-mestra. Pela primeira vez, os documentos contam a mesma história: os desaparecimentos eram parte de um esquema escondido na rotina administrativa do hotel. Camilo descobriu a fraude e tentou impedir que continuasse.',
        imagem: 'assets/cenarios/cena-descoberta/cena3.PNG'
      },
      {
        kicker: 'O ÚLTIMO CONFRONTO',
        titulo: 'A versão de Matteo desmorona',
        texto: 'Diante das contradições, Matteo já não consegue sustentar sua versão. A chave sem devolução, a pasta vista por Thomas e os registros adulterados reconstituem sua movimentação naquela noite. O investigador comunica a polícia local, e Matteo é levado para responder pelo que fez. A verdade sobre Camilo finalmente vem à tona.',
        imagem: 'assets/cenarios/cena-descoberta/cena2.PNG'
      },
      {
        kicker: 'AMANHECER · CASO ENCERRADO',
        titulo: 'O silêncio depois da tempestade',
        texto: 'Quando o dia amanhece, o Hotel Belladonna parece outro lugar. O caso de Camilo está encerrado, e as provas seguem para as autoridades. Mas, ao guardar o caderno, o investigador observa no mapa os outros pontos da região marcados no relatório inicial. Este mistério terminou. A investigação maior, não.',
        imagem: 'assets/cenarios/exterior/jardim.png'
      }
    ]
  });
  retornoAposAcusacaoErrada = () => carregarCena('recepcao');
  // Relações entre pistas usadas pelo botão "Analisar" do caderno.
  // A dedução financeira e a rota lateral também podem ser descobertas manualmente.
  investigacao.adicionarRelacao({
    pistas: ['bilhete-camilo', 'livro-caixa'],
    deducao: deducoesFinais.find(item => item.id === 'deducao-motivo-financeiro')
  });
  investigacao.adicionarRelacao({
    pistas: ['barro-jardim', 'registro-limpeza'],
    deducao: deducoesFinais.find(item => item.id === 'deducao-rota-jardim')
  });
  if (!roteiroInteracoesRegistrado) {
    [
      {
        id: 'pergunta-margaret-bilhete', personagem: 'margaret',
        texto: 'Camilo comentou alguma coisa sobre os registros do hotel?',
        resposta: 'Comentou, sim. Alguns dias antes, ele disse que havia encontrado cobranças estranhas entre as despesas da equipe. Não queria me preocupar e prometeu resolver depois da apresentação. Naquela noite, parecia decidido a conversar com alguém.'
      },
      {
        id: 'pergunta-jaqueline-chave', personagem: 'jaqueline',
        texto: 'Quem teve acesso à chave-mestra naquela noite?',
        resposta: 'Matteo pediu a chave dizendo que precisava conferir uma porta do andar superior. Eu anotei a retirada, mas não me lembro de ter recebido a assinatura de devolução. Na correria da recepção, achei que ele tivesse resolvido isso com a coordenação.'
      },
      {
        id: 'pergunta-thomas-pasta', personagem: 'thomas',
        texto: 'Você reconhece a pasta que viu no corredor?',
        resposta: 'Era a pasta rígida usada para guardar os registros da equipe. Vi Matteo carregando algo parecido, embora ele tivesse dito que já estava encerrando o expediente. Não quis questionar na hora.'
      },
      {
        id: 'pergunta-matteo-livro', personagem: 'matteo',
        texto: 'O que pode dizer sobre as despesas de manutenção?',
        resposta: 'Eu organizo dezenas de registros. Se há algum erro, pode ser de preenchimento. Não tenho motivo para esconder um livro de despesas e Camilo não entendia como a administração funciona.'
      }
    ].forEach(pergunta => interrogatorio.registrarPergunta({
      ...pergunta,
      requerPistas: pergunta.id === 'pergunta-margaret-bilhete' ? ['bilhete-camilo']
        : pergunta.id === 'pergunta-jaqueline-chave' ? ['registro-chave']
        : pergunta.id === 'pergunta-thomas-pasta' ? ['relato-thomas']
        : [],
      requerDeducoes: pergunta.id === 'pergunta-matteo-livro' ? ['deducao-motivo-financeiro'] : []
    }));
    confronto.registrarConfronto({
      id: 'confronto-matteo-caixa',
      personagem: 'matteo',
      texto: 'Apresentar o livro de despesas adulterado',
      evidenciaId: 'livro-caixa',
      requerPistas: ['bilhete-camilo'],
      requerDeducoes: ['deducao-motivo-financeiro'],
      resposta: 'Matteo examina os lançamentos e perde a segurança. Diz que Camilo não tinha o direito de mexer nos registros, depois admite que retirou objetos do estoque e falsificou despesas para cobrir os desaparecimentos. Insiste que foi apenas uma fraude administrativa — mas não consegue explicar por que levou a chave-mestra naquela noite.',
      registro: {
        id: 'contradicao-matteo',
        titulo: 'Matteo admite a fraude, mas omite a visita ao quarto',
        categoria: 'Contradição em interrogatório',
        descricao: 'Confrontado com o livro de despesas, Matteo admite ter falsificado lançamentos e desviado objetos. Ainda nega ter procurado Camilo na noite do crime, apesar do bilhete, da chave sem devolução e do relato de Thomas.',
        origem: 'Confronto com Matteo'
      }
    });
    roteiroInteracoesRegistrado = true;
  }
}
function registrarEvidenciaDoCaso(id) {
  const evidencia = evidenciasDoCaso.find(item => item.id === id);
  if (!evidencia) return null;
  const resultado = investigacao.registrar(evidencia);
  if (resultado.nova) {
    const ids = new Set(investigacao.listar().map(item => item.id));
    const deducoes = [
      { id: 'deducao-motivo-financeiro', requisitos: ['bilhete-camilo','livro-caixa'] },
      { id: 'deducao-acesso-matteo', requisitos: ['registro-chave','registro-limpeza','relato-thomas'] },
      { id: 'deducao-rota-jardim', requisitos: ['barro-jardim','registro-limpeza'] }
    ];
    deducoes.forEach(regra => {
      if (regra.requisitos.every(chave => ids.has(chave))) {
        const deducao = deducoesFinais.find(item => item.id === regra.id);
        if (deducao) investigacao.registrarDeducao(deducao);
      }
    });
    if (!elementos.caderno.classList.contains('is-hidden')) renderizarCaderno();
    atualizarObjetivo('NOVA PISTA REGISTRADA: ' + evidencia.titulo);
  }
  return resultado;
}

function mostrarPistaEncontrada(pista) {
  if (!pista) return;
  const cartao = document.createElement('article');
  cartao.className = 'evidence-reveal';

  const topo = document.createElement('div');
  topo.className = 'evidence-reveal-heading';

  const categoria = document.createElement('span');
  categoria.className = 'evidence-reveal-category';
  categoria.textContent = pista.categoria || 'Pista';

  const titulo = document.createElement('h4');
  titulo.textContent = pista.titulo || 'Nova informação';

  const descricao = document.createElement('p');
  descricao.textContent = pista.descricao || 'A informação foi registrada no caderno.';

  const origem = document.createElement('small');
  origem.textContent = pista.origem ? 'REGISTRADO EM: ' + pista.origem : 'REGISTRADO NO CADERNO';

  const fechar = document.createElement('button');
  fechar.type = 'button';
  fechar.className = 'evidence-reveal-close';
  fechar.textContent = 'FECHAR';
  fechar.addEventListener('click', () => cartao.remove());

  topo.append(categoria, fechar);
  cartao.append(topo, titulo, descricao, origem);
  elementos.acoes.prepend(cartao);
  cartao.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function obterPendenciasAcusacao() {
  const pistas = new Set(investigacao.listar().map(item => item.id));
  const deducoes = new Set(investigacao.listarDeducoes().map(item => item.id));
  const pendencias = [];

  if (!pistas.has('camilo-encontrado')) {
    pendencias.push('Examinar o quarto de Camilo');
  }

  evidenciasDoCaso
    .filter(item => !pistas.has(item.id))
    .forEach(item => pendencias.push('Encontrar: ' + item.titulo));

  if (quadro.listarEnvolvidos().length < 10) {
    pendencias.push('Conversar com os dez envolvidos');
  }

  const progresso = quadro.progresso();
  if (progresso.concluidas < progresso.total) {
    pendencias.push('Confirmar as cinco conexões entre os personagens');
  }

  if (!progresso.reconstruido) {
    pendencias.push('Reconstruir a história no caderno');
  }

  const nomesDeducoes = {
    'deducao-motivo-financeiro': 'Confirmar o motivo financeiro',
    'deducao-acesso-matteo': 'Confirmar o acesso pela chave-mestra',
    'deducao-rota-jardim': 'Confirmar a rota da passagem lateral',
    'relacao-envolvidos-danni-donna': 'Cruzar os relatos de Danni e Donna',
    'relacao-envolvidos-jaqueline-matteo': 'Cruzar os relatos de Jaqueline e Matteo',
    'relacao-envolvidos-camilo-margaret': 'Cruzar os relatos de Camilo e Margaret',
    'relacao-envolvidos-jassir-snevak': 'Cruzar os relatos de Jassir e Snevak',
    'relacao-envolvidos-sullivan-thomas': 'Cruzar os relatos de Sullivan e Thomas'
  };

  deducoesObrigatorias
    .filter(id => !deducoes.has(id))
    .forEach(id => pendencias.push(nomesDeducoes[id] || 'Registrar uma dedução obrigatória'));

  if (!pistas.has('contradicao-matteo')) {
    pendencias.push('Confrontar Matteo com o livro de despesas');
  }

  return [...new Set(pendencias)];
}

function investigacaoProntaParaAcusacao() {
  return obterPendenciasAcusacao().length === 0;
}

function renderizarResumoProgressoCaderno() {
  const pistas = new Set(investigacao.listar().map(item => item.id));
  const envolvidos = quadro.listarEnvolvidos();
  const progresso = quadro.progresso();
  const secao = document.createElement('section');
  secao.className = 'notebook-reconstruction notebook-progress-summary';

  const titulo = document.createElement('h3');
  titulo.textContent = 'ROTEIRO DE INVESTIGAÇÃO';
  secao.appendChild(titulo);

  const introducao = document.createElement('p');
  introducao.textContent = 'Acompanhe o que já foi descoberto e veja exatamente o que falta para liberar a acusação final.';
  secao.appendChild(introducao);

  const etapas = [
    {
      titulo: 'Examinar o quarto de Camilo',
      feito: pistas.has('camilo-encontrado'),
      detalhe: 'Faça o exame inicial no quarto de Camilo.'
    },
    ...evidenciasDoCaso.map(item => ({
      titulo: item.titulo,
      feito: pistas.has(item.id),
      detalhe: 'Local: ' + item.origem + '.'
    })),
    {
      titulo: 'Conhecer os 10 envolvidos',
      feito: envolvidos.length === 10,
      detalhe: envolvidos.length + ' de 10 personagens registrados no quadro.'
    },
    {
      titulo: 'Confirmar as cinco conexões',
      feito: progresso.concluidas === progresso.total,
      detalhe: progresso.concluidas + ' de ' + progresso.total + ' conexões confirmadas.'
    },
    {
      titulo: 'Reconstruir a história no caderno',
      feito: progresso.reconstruido,
      detalhe: progresso.reconstruido ? 'A reconstrução foi concluída.' : 'Na aba Envolvidos, clique em “Reconstruir a história do caso” depois de confirmar as cinco conexões.'
    },
    {
      titulo: 'Confrontar Matteo com o livro de despesas',
      feito: pistas.has('contradicao-matteo'),
      detalhe: 'Depois de obter a dedução financeira, volte à sala dos funcionários e apresente “Lançamentos adulterados” a Matteo.'
    },
    {
      titulo: 'Liberar a acusação final',
      feito: investigacaoProntaParaAcusacao(),
      detalhe: investigacaoProntaParaAcusacao() ? 'Volte à recepção para apresentar sua acusação.' : 'Conclua todas as etapas anteriores para liberar a acusação na recepção.'
    }
  ];

  const lista = document.createElement('div');
  lista.className = 'notebook-connection-list';
  etapas.forEach(etapa => {
    const item = document.createElement('article');
    item.className = 'notebook-entry';
    const estado = document.createElement('span');
    estado.className = 'notebook-category';
    estado.textContent = etapa.feito ? 'CONCLUÍDO' : 'PENDENTE';
    const nome = document.createElement('h3');
    nome.textContent = etapa.titulo;
    const detalhe = document.createElement('p');
    detalhe.textContent = etapa.detalhe;
    item.append(estado, nome, detalhe);
    lista.appendChild(item);
  });
  secao.appendChild(lista);
  if (investigacaoProntaParaAcusacao()) {
    const finalizar = document.createElement('button');
    finalizar.type = 'button';
    finalizar.className = 'notebook-analyze notebook-finalize-button';
    finalizar.textContent = 'APRESENTAR ACUSAÇÃO E FINALIZAR O JOGO';
    finalizar.addEventListener('click', () => {
      fecharCaderno();
      abrirSelecaoCulpado();
    });
    secao.appendChild(finalizar);
  }
  elementos.conteudoCaderno.appendChild(secao);
}

const locaisTerreo = [
  'recepcao',
  'salao',
  'bar',
  'corredor-servico',
  'cozinha',
  'sala-funcionarios',
  'jardim'
];

const quadrosIntroducao = [
  {
    titulo: 'Uma região em alerta',
    kicker: 'DEPARTAMENTO DE POLÍCIA — 23H17',
    descricao: 'Uma nova notificação chega ao investigador: uma sequência de assassinatos foi registrada em diferentes pontos da região. Os casos ainda não têm uma ligação confirmada.',
    imagem: 'assets/cenarios/cena-introducao/cena1.png'
  },
  {
    titulo: 'Um ponto em comum',
    kicker: 'RELATÓRIO DE OCORRÊNCIAS',
    descricao: 'Ao analisar os endereços no mapa, ele percebe um detalhe inquietante: os locais dos crimes cercam uma mesma área. No centro dela está o Hotel Belladonna.',
    imagem: 'assets/cenarios/cena-introducao/cena2.png'
  },
  {
    titulo: 'A chegada ao Belladonna',
    kicker: 'INVESTIGAÇÃO EM ANDAMENTO — NOITE CHUVOSA',
    descricao: 'Para acompanhar a região de perto, o investigador decide se hospedar no hotel. A chuva cobre as ruas quando ele chega ao Belladonna, sem imaginar o quanto aquela estadia mudará a investigação.',
    imagem: 'assets/cenarios/cena-introducao/cena3.png'
  }
];

const quadrosCrime = [
  {
    titulo: 'Uma noite interrompida',
    kicker: 'HOTEL BELLADONNA — MADRUGADA',
    imagem: 'assets/cenarios/cena-descoberta/cena1.jpg'
  },
  {
    titulo: 'O quarto de Camilo',
    kicker: 'UMA DESCOBERTA QUE MUDA TUDO',
    imagem: 'assets/cenarios/cena-descoberta/cena2.PNG'
  },
  {
    titulo: 'Todos sob suspeita',
    kicker: 'NINGUÉM DEIXA O HOTEL',
    imagem: 'assets/cenarios/cena-descoberta/cena3.PNG'
  }
];

let cenaAtual = 'recepcao';
let dialogoAtual = [];
let indiceDialogo = 0;
let temporizadorAnimacao = null;
let indiceCinematic = 0;
let temporizadorCinematic = null;
let quadrosCinematicAtuais = quadrosCrime;
let tipoCinematic = 'crime';
let locaisVisitados = new Set();
let conversasConcluidas = new Set();
let andarSuperiorLiberado = false;
let noiteEncerrada = false;
let crimeRevelado = false;
let abaCadernoAtual = 'clues';

function entrarNoHotel() {
  elementos.menu.classList.add('is-leaving');
  window.setTimeout(() => {
    elementos.menu.classList.add('is-hidden');
    iniciarCinematicIntroducao();
  }, 850);
}

function iniciarPrimeiraNoite() {
  locaisVisitados = new Set();
  conversasConcluidas = new Set();
  andarSuperiorLiberado = false;
  noiteEncerrada = false;
  crimeRevelado = false;
  abaCadernoAtual = 'clues';
  elementos.retornoAnalise.textContent = '';
  elementos.abrirCaderno.classList.add('is-hidden');
  investigacao.reiniciar();
  quadro.reiniciar();
  interrogatorio.reiniciar();
  confronto.reiniciar();
  desfecho.reiniciarTentativas();
  roteiroInteracoesRegistrado = false;
  configurarRoteiroFinal();
  atualizarObjetivo();
  carregarCena('recepcao');
}

function atualizarObjetivo(mensagem = '') {
  if (crimeRevelado) {
    const pistas = new Set(investigacao.listar().map(item => item.id));
    const evidenciasEncontradas = evidenciasDoCaso.filter(item => pistas.has(item.id)).length;
    const progresso = quadro.progresso();

    if (mensagem) {
      elementos.objetivo.textContent = mensagem;
    } else if (!pistas.has('camilo-encontrado')) {
      elementos.objetivo.textContent = 'OBJETIVO: EXAMINE O QUARTO DE CAMILO';
    } else if (evidenciasEncontradas < evidenciasDoCaso.length) {
      elementos.objetivo.textContent = `INVESTIGAÇÃO: ${evidenciasEncontradas}/6 EVIDÊNCIAS — CONSULTE O CADERNO`;
    } else if (quadro.listarEnvolvidos().length < 10) {
      elementos.objetivo.textContent = 'INVESTIGAÇÃO: CONVERSE COM TODOS OS ENVOLVIDOS';
    } else if (!quadro.podeFecharCaso()) {
      elementos.objetivo.textContent = `CADERNO: ${progresso.concluidas}/5 CONEXÕES CONFIRMADAS`;
    } else if (!progresso.reconstruido) {
      elementos.objetivo.textContent = 'CADERNO: RECONSTRUA A HISTÓRIA DO CASO';
    } else if (!pistas.has('contradicao-matteo')) {
      elementos.objetivo.textContent = 'OBJETIVO: CONFRONTE MATTEO COM O LIVRO DE DESPESAS';
    } else if (!investigacaoProntaParaAcusacao()) {
      elementos.objetivo.textContent = 'OBJETIVO: REVISE AS DEDUÇÕES NO CADERNO';
    } else {
      elementos.objetivo.textContent = 'OBJETIVO: VOLTE À RECEPÇÃO E APRESENTE A ACUSAÇÃO';
    }
  } else if (noiteEncerrada) {
    elementos.objetivo.textContent = 'A MADRUGADA — ALGO ACONTECEU NO HOTEL';
  } else if (andarSuperiorLiberado) {
    elementos.objetivo.textContent = 'OBJETIVO: SUBA, ENCONTRE SEU QUARTO E DESCANSE';
  } else {
    const faltam = locaisTerreo.filter(id => !locaisVisitados.has(id)).length;
    elementos.objetivo.textContent = mensagem ||
      (faltam === 0
        ? 'OBJETIVO: VOLTE À RECEPÇÃO'
        : `OBJETIVO: CONHEÇA OS AMBIENTES DO TÉRREO — ${locaisTerreo.length - faltam}/${locaisTerreo.length}`);
  }
}

function iniciarCinematicIntroducao() {
  window.clearTimeout(temporizadorCinematic);
  quadrosCinematicAtuais = quadrosIntroducao;
  tipoCinematic = 'introducao';
  indiceCinematic = 0;
  elementos.cinematic.classList.remove('is-hidden');
  exibirQuadroCrime();
}

function iniciarCinematicCrime() {
  window.clearTimeout(temporizadorCinematic);
  quadrosCinematicAtuais = quadrosCrime;
  tipoCinematic = 'crime';
  indiceCinematic = 0;
  elementos.cinematic.classList.remove('is-hidden');
  exibirQuadroCrime();
}

function exibirQuadroCrime() {
  const quadro = quadrosCinematicAtuais[indiceCinematic];
  if (!quadro) {
    finalizarCinematicCrime();
    return;
  }

  elementos.cinematic.classList.remove('is-changing');
  void elementos.cinematic.offsetWidth;
  elementos.cinematic.classList.add('is-changing');
  elementos.cinematicImagem.style.backgroundImage = quadro.fundo ||
    `linear-gradient(0deg, rgba(10,10,12,.48), rgba(10,10,12,.04) 65%), url("${quadro.imagem}")`;
  elementos.cinematicImagem.style.backgroundColor = '#101116';
  elementos.cinematicDescricao.textContent = quadro.descricao || '';
  elementos.cinematicDescricao.classList.toggle('is-hidden', !quadro.descricao);
  elementos.cinematicTitulo.textContent = quadro.titulo;
  elementos.cinematicKicker.textContent = quadro.kicker;
  elementos.cinematicProgresso.textContent = `0${indiceCinematic + 1} / 0${quadrosCinematicAtuais.length}`;
  elementos.cinematicPular.textContent =
    indiceCinematic === quadrosCinematicAtuais.length - 1 ? 'CONTINUAR →' : 'PRÓXIMO →';

  window.clearTimeout(temporizadorCinematic);
  temporizadorCinematic = window.setTimeout(() => {
    if (indiceCinematic < quadrosCinematicAtuais.length - 1) {
      indiceCinematic += 1;
      exibirQuadroCrime();
    } else {
      finalizarCinematicCrime();
    }
  }, tipoCinematic === 'introducao' ? 6200 : 4300);
}

function avancarCinematicCrime() {
  window.clearTimeout(temporizadorCinematic);
  if (indiceCinematic < quadrosCinematicAtuais.length - 1) {
    indiceCinematic += 1;
    exibirQuadroCrime();
  } else {
    finalizarCinematicCrime();
  }
}

function finalizarCinematicCrime() {
  window.clearTimeout(temporizadorCinematic);
  elementos.cinematic.classList.add('is-hidden');
  if (tipoCinematic === 'introducao') {
    elementos.jogo.classList.remove('is-hidden');
    iniciarPrimeiraNoite();
    return;
  }
  elementos.jogo.classList.remove('is-hidden');
  crimeRevelado = true;
  elementos.abrirCaderno.classList.remove('is-hidden');
  carregarCena('quarto-camilo');
  atualizarObjetivo();
}

function dormir() {
  if (cenaAtual !== 'quarto-investigacao' || noiteEncerrada) return;
  noiteEncerrada = true;
  elementos.acoes.replaceChildren();
  abrirPainelDialogo();
  elementos.nomeFalante.textContent = 'NARRAÇÃO';
  elementos.texto.textContent = 'O investigador apaga a luz e se deita. O cansaço vence pouco a pouco, enquanto a chuva continua a bater nas vidraças. Algumas horas depois, vozes e passos apressados no corredor interrompem o silêncio.';
  elementos.continuar.textContent = 'ACORDAR →';
  elementos.continuar.disabled = false;
  elementos.fecharDialogo.disabled = true;
  atualizarObjetivo();
  // Dá um breve intervalo para a narração e inicia a descoberta automaticamente.
  window.clearTimeout(temporizadorCinematic);
  temporizadorCinematic = window.setTimeout(() => {
    if (noiteEncerrada && cenaAtual === 'quarto-investigacao') iniciarCinematicCrime();
  }, 1800);
}

function voltarAoMenu() {
  window.clearTimeout(temporizadorCinematic);
  fecharCaderno();
  encerrarDialogo();
  elementos.overlayPausa.classList.add('is-hidden');
  elementos.acusacao.classList.add('is-hidden');
  elementos.encerramento.classList.add('is-hidden');
  elementos.cinematic.classList.add('is-hidden');
  elementos.jogo.classList.add('is-hidden');
  elementos.menu.classList.remove('is-hidden', 'is-leaving');
}

function carregarCena(idCena) {
  const cena = cenarios[idCena];
  if (!cena) return;

  if (idCena === 'elevador' && !andarSuperiorLiberado) return;
  if (idCena === 'corredor-superior' && !andarSuperiorLiberado) return;
  if (idCena === 'quarto-camilo' && !crimeRevelado) return;

  // Revela o novo ambiente com uma transição breve e dramática.
  if (elementos.cena._sceneTransitionTimer) {
    window.clearTimeout(elementos.cena._sceneTransitionTimer);
  }
  elementos.cena.classList.remove('is-scene-entering');
  void elementos.cena.offsetWidth;
  elementos.cena.classList.add('is-scene-entering');
  elementos.cena._sceneTransitionTimer = window.setTimeout(() => {
    elementos.cena.classList.remove('is-scene-entering');
    elementos.cena._sceneTransitionTimer = null;
  }, 900);

  cenaAtual = idCena;
  elementos.nomeLocal.textContent = cena.nome;
  elementos.nomePainel.textContent = cena.nome;
  elementos.etiquetaCena.textContent = cena.nome.toLocaleUpperCase('pt-BR');
  elementos.placeholder.textContent = '';
  elementos.personagem.onerror = null;
  elementos.personagem.dataset.spritePath = '';
  elementos.personagem.classList.add('is-hidden');
  elementos.personagem.removeAttribute('src');
  elementos.cena.style.backgroundImage =
    cena.imagem
      ? `linear-gradient(135deg, rgba(20, 18, 20, .35), rgba(17, 17, 20, .78)), url("${cena.imagem}")`
      : (cena.fundo || 'linear-gradient(135deg, #292327, #101115)');

  encerrarDialogo();
  if (cena.andar === 'terreo') locaisVisitados.add(idCena);

  if (idCena === 'recepcao' && !andarSuperiorLiberado &&
      locaisTerreo.every(id => locaisVisitados.has(id))) {
    andarSuperiorLiberado = true;
    atualizarObjetivo('TODOS OS AMBIENTES DO TÉRREO VISITADOS — O ELEVADOR FOI LIBERADO');
  } else {
    atualizarObjetivo();
  }

  desenharNavegacao(cena.acessos);
  desenharAcoesDaCena(idCena);
}

function desenharNavegacao(acessos) {
  elementos.navegacao.replaceChildren();
  acessos.forEach(id => {
    if (id === 'elevador' && !andarSuperiorLiberado) return;
    const destino = cenarios[id];
    if (!destino) return;
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'location-button';
    botao.textContent = destino.nome;
    botao.addEventListener('click', () => carregarCena(id));
    elementos.navegacao.appendChild(botao);
  });

  if (cenaAtual === 'recepcao' && andarSuperiorLiberado) {
    // O acesso ao elevador aparece na recepção depois da visita a todo o térreo.
    const elevador = document.createElement('button');
    elevador.type = 'button';
    elevador.className = 'location-button';
    elevador.textContent = 'Elevador — andar superior';
    elevador.addEventListener('click', () => carregarCena('elevador'));
    elementos.navegacao.appendChild(elevador);
  }

  if (cenaAtual === 'elevador' && andarSuperiorLiberado) {
    const corredor = document.createElement('button');
    corredor.type = 'button';
    corredor.className = 'location-button';
    corredor.textContent = 'Subir ao corredor';
    corredor.addEventListener('click', () => carregarCena('corredor-superior'));
    elementos.navegacao.appendChild(corredor);
  }
}

function desenharAcoesDaCena(idCena) {
  elementos.acoes.replaceChildren();

  // A tela de investigação também pode ser reconstruída depois de abrir o caderno
  // ou voltar de uma conversa. A pista inicial confirma o estado do caso caso
  // a variável visual da cinematic tenha sido reinicializada.
  const casoEmInvestigacao = crimeRevelado || investigacao.temPista('camilo-encontrado');
  const conversas = obterDialogosDaCena(dialogos, idCena);

  conversas.forEach(conversa => {
    const chave = `${idCena}:${conversa.id}`;
    const nomePessoa = conversa.rotulo.replace(/^(Conversar|Falar) com /i, '');

    // Antes do crime, existe apenas a conversa de apresentação.
    if (!casoEmInvestigacao) {
      if (!conversasConcluidas.has(chave)) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'action-button';
        botao.textContent = conversa.rotulo;
        botao.addEventListener('click', () => iniciarDialogo(idCena, conversa.id));
        elementos.acoes.appendChild(botao);
      }
      return;
    }

    // Depois do crime, as perguntas ficam recolhidas por personagem.
    if (!conversasConcluidas.has(chave)) {
      const botaoInicial = document.createElement('button');
      botaoInicial.type = 'button';
      botaoInicial.className = 'action-button';
      botaoInicial.textContent = conversa.rotulo;
      botaoInicial.addEventListener('click', () => iniciarDialogo(idCena, conversa.id));
      elementos.acoes.appendChild(botaoInicial);
      return;
    }

    const contexto = {
      pistas: investigacao.listar().map(item => item.id),
      deducoes: investigacao.listarDeducoes().map(item => item.id)
    };
    const perguntas = interrogatorio.listarPerguntas(conversa.id, contexto);
    const disponiveis = perguntas.filter(pergunta => pergunta.desbloqueada && !pergunta.respondida);
    const respondidas = perguntas.filter(pergunta => pergunta.respondida);

    if (perguntas.length) {
      const grupo = document.createElement('details');
      grupo.className = 'interrogation-accordion';
      const resumo = document.createElement('summary');
      resumo.className = 'interrogation-summary';
      resumo.textContent = `Interrogar ${nomePessoa} · ${disponiveis.length} pergunta(s) disponível(is)`;
      grupo.appendChild(resumo);

      const conteudo = document.createElement('div');
      conteudo.className = 'interrogation-details';
      if (disponiveis.length === 0 && respondidas.length === 0) {
        const aviso = document.createElement('p');
        aviso.className = 'action-note';
        aviso.textContent = 'Ainda não há perguntas disponíveis. Encontre novas pistas e consulte as deduções no caderno.';
        conteudo.appendChild(aviso);
      }
      perguntas.filter(pergunta => pergunta.desbloqueada).forEach(pergunta => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'action-button interrogation-question';
        botao.textContent = pergunta.respondida ? '✓ ' + pergunta.texto : pergunta.texto;
        botao.disabled = pergunta.respondida;
        botao.addEventListener('click', () => executarPerguntaInterrogatorio(pergunta.id, conversa.id));
        conteudo.appendChild(botao);
      });
      if (respondidas.length === perguntas.length) {
        const concluido = document.createElement('p');
        concluido.className = 'interrogation-complete';
        concluido.textContent = 'Depoimento concluído. Todas as perguntas disponíveis já foram feitas.';
        conteudo.appendChild(concluido);
      }
      grupo.appendChild(conteudo);
      elementos.acoes.appendChild(grupo);
    }

    const confrontosDisponiveis = confronto.listarConfrontos(conversa.id, contexto);
    if (confrontosDisponiveis.length) {
      const grupoConfronto = document.createElement('details');
      grupoConfronto.className = 'interrogation-accordion confrontation-accordion';
      const resumoConfronto = document.createElement('summary');
      resumoConfronto.className = 'interrogation-summary';
      resumoConfronto.textContent = 'Apresentar evidência a ' + nomePessoa;
      grupoConfronto.appendChild(resumoConfronto);

      confrontosDisponiveis.forEach(item => {
        const linha = document.createElement('div');
        linha.className = 'confrontation-row';
        const descricao = document.createElement('span');
        descricao.className = 'action-note';
        descricao.textContent = item.texto;
        linha.appendChild(descricao);

        const seletor = document.createElement('select');
        seletor.className = 'action-button confrontation-select';
        seletor.setAttribute('aria-label', 'Escolher evidência para apresentar');
        seletor.add(new Option('Escolha uma evidência...', ''));
        investigacao.listar().forEach(pista => seletor.add(new Option(pista.titulo || pista.id, pista.id)));
        seletor.disabled = !item.desbloqueado || item.resolvido || investigacao.listar().length === 0;
        linha.appendChild(seletor);

        const botaoConfrontar = document.createElement('button');
        botaoConfrontar.type = 'button';
        botaoConfrontar.className = 'action-button interrogation-question';
        botaoConfrontar.textContent = item.resolvido ? '✓ Confronto concluído' : 'Apresentar';
        botaoConfrontar.disabled = seletor.disabled;
        botaoConfrontar.addEventListener('click', () => {
          if (!seletor.value) {
            elementos.retornoAnalise.textContent = 'Escolha uma evidência do caderno.';
            return;
          }
          executarConfronto(item.id, conversa.id, seletor.value);
        });
        linha.appendChild(botaoConfrontar);
        grupoConfronto.appendChild(linha);
      });
      elementos.acoes.appendChild(grupoConfronto);
    }
  });

  if (idCena === 'quarto-investigacao' && !noiteEncerrada) {
    const botaoDormir = document.createElement('button');
    botaoDormir.type = 'button';
    botaoDormir.className = 'action-button action-button-primary';
    botaoDormir.textContent = 'Apagar as luzes e dormir';
    botaoDormir.addEventListener('click', dormir);
    elementos.acoes.appendChild(botaoDormir);
  }

  if (idCena === 'quarto-camilo' && !investigacao.temPista('camilo-encontrado')) {
    const examinar = document.createElement('button');
    examinar.type = 'button';
    examinar.className = 'action-button action-button-primary';
    examinar.textContent = 'Examinar o local do crime';
    examinar.addEventListener('click', examinarLocalDoCrime);
    elementos.acoes.appendChild(examinar);

    const nota = document.createElement('span');
    nota.className = 'action-note';
    nota.textContent = 'O primeiro exame será registrado no caderno.';
    elementos.acoes.appendChild(nota);
  } else if (idCena === 'quarto-camilo') {
    const nota = document.createElement('span');
    nota.className = 'action-note';
    nota.textContent = 'Exame inicial registrado. Continue investigando o quarto e converse com os funcionários.';
    elementos.acoes.appendChild(nota);
  }

  if (casoEmInvestigacao) {
    evidenciasDoCaso.filter(item => item.cena === idCena && !investigacao.temPista(item.id)).forEach(item => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'action-button action-button-primary';
      botao.textContent = item.acao;
      botao.addEventListener('click', () => {
        const resultado = registrarEvidenciaDoCaso(item.id);
        desenharAcoesDaCena(cenaAtual);
        mostrarPistaEncontrada(resultado?.pista || investigacao.obterPista(item.id));
      });
      elementos.acoes.appendChild(botao);
    });

    evidenciasDoCaso
      .filter(item => item.cena === idCena && investigacao.temPista(item.id))
      .forEach(item => {
        const status = document.createElement('p');
        status.className = 'evidence-found-note';
        status.textContent = '✓ PISTA REGISTRADA NO CADERNO: ' + item.titulo;
        elementos.acoes.appendChild(status);
      });
    if (idCena === 'recepcao') {
      const notaFinal = document.createElement('span');
      notaFinal.className = 'action-note';
      if (investigacaoProntaParaAcusacao()) {
        const acusar = document.createElement('button');
        acusar.type = 'button';
        acusar.className = 'action-button action-button-primary';
        acusar.textContent = 'Apresentar a acusação final';
        acusar.addEventListener('click', abrirSelecaoCulpado);
        elementos.acoes.appendChild(acusar);
      } else {
        notaFinal.textContent = 'A acusação final será liberada quando todas as evidências, deduções e cinco conexões do caderno estiverem completas.';
        elementos.acoes.appendChild(notaFinal);
      }
    }
  }
}


function examinarLocalDoCrime() {
  const resultado = investigacao.registrar({
    id: 'camilo-encontrado',
    titulo: 'Camilo foi encontrado morto',
    categoria: 'Cena do crime',
    descricao: 'Camilo, músico e parceiro musical de Margaret, foi encontrado morto no próprio quarto na madrugada de 17 de outubro de 1936.',
    origem: 'Quarto de Camilo',
    desbloqueadaEm: 'Após a sequência cinematográfica do crime'
  });
  desenharAcoesDaCena(cenaAtual);
  mostrarPistaEncontrada(resultado.pista);
  elementos.retornoAnalise.textContent = resultado.nova
    ? 'Nova informação registrada no caderno.'
    : 'Essa informação já está registrada.';
  atualizarObjetivo('CENA REGISTRADA — CONTINUE EXAMINANDO O QUARTO');
}

function abrirCaderno() {
  if (!crimeRevelado) {
    elementos.retornoAnalise.textContent = 'O caderno de investigação será liberado quando o crime for descoberto.';
    return;
  }
  renderizarCaderno();
  elementos.caderno.classList.remove('is-hidden');
}

function fecharCaderno() {
  elementos.caderno.classList.add('is-hidden');
}

function renderizarCaderno() {
  const combinadorDePistas = document.querySelector('.notebook-combine');
  if (combinadorDePistas) {
    // Não existe mais seleção manual de pares de pistas.
    // Evidências liberam deduções automaticamente; pares de pessoas são
    // cruzados exclusivamente na aba Envolvidos.
    combinadorDePistas.classList.add('is-hidden');
  }
  if (abaCadernoAtual === 'connections') {
    renderizarQuadroDeEnvolvidos();
    document.querySelectorAll('[data-notebook-tab]').forEach(botao => botao.classList.toggle('is-active', botao.dataset.notebookTab === abaCadernoAtual));
    return;
  }
  const pistas = investigacao.listar();
  const deducoes = investigacao.listarDeducoes();
  elementos.conteudoCaderno.replaceChildren();
  document.querySelectorAll('[data-notebook-tab]').forEach(botao => {
    botao.classList.toggle('is-active', botao.dataset.notebookTab === abaCadernoAtual);
  });

  const itens = abaCadernoAtual === 'clues' ? pistas : deducoes;
  if (abaCadernoAtual === 'clues') {
    const orientacao = document.createElement('p');
    orientacao.className = 'notebook-board-intro';
    orientacao.textContent = 'Examine os locais para registrar evidências. As deduções surgem automaticamente quando as pistas necessárias são encontradas. Para cruzar relatos de personagens, use a aba Envolvidos.';
    elementos.conteudoCaderno.appendChild(orientacao);
  } else if (abaCadernoAtual === 'deductions') {
    const orientacao = document.createElement('p');
    orientacao.className = 'notebook-board-intro';
    orientacao.textContent = 'Estas conclusões são montadas automaticamente a partir das evidências e das conexões confirmadas na aba Envolvidos. Consulte o roteiro abaixo para acompanhar o que falta antes da acusação.';
    elementos.conteudoCaderno.appendChild(orientacao);
  }
  if (!itens.length) {
    const vazio = document.createElement('p');
    vazio.className = 'notebook-empty';
    vazio.textContent = abaCadernoAtual === 'clues'
      ? 'Nenhuma pista registrada ainda. Examine os cenários e converse com as pessoas do hotel.'
      : 'Nenhuma dedução desbloqueada ainda. As conclusões aparecerão aqui automaticamente quando as pistas e conexões necessárias forem descobertas.';
    elementos.conteudoCaderno.appendChild(vazio);
  } else {
    itens.forEach(item => {
      const artigo = document.createElement('article');
      artigo.className = 'notebook-entry';
      const titulo = document.createElement('h3');
      titulo.textContent = item.titulo;
      const categoria = document.createElement('span');
      categoria.className = 'notebook-category';
      categoria.textContent = item.categoria || 'Dedução';
      const descricao = document.createElement('p');
      descricao.textContent = item.descricao;
      const origem = document.createElement('small');
      origem.textContent = item.origem ? 'Origem: ' + item.origem : '';
      artigo.append(categoria, titulo, descricao, origem);
      elementos.conteudoCaderno.appendChild(artigo);
    });
  }

  [elementos.pistaA, elementos.pistaB].forEach(select => {
    const valor = select.value;
    select.replaceChildren(new Option(select === elementos.pistaA ? 'Primeira pista' : 'Segunda pista', ''));
    pistas.forEach(pista => select.add(new Option(pista.titulo, pista.id)));
    if (pistas.some(p => p.id === valor)) select.value = valor;
  });
  elementos.analisarPistas.disabled = pistas.length < 2;
  renderizarResumoProgressoCaderno();
}

function renderizarQuadroDeEnvolvidos() {
  const envolvidos = quadro.listarEnvolvidos();
  const relacoes = quadro.listarRelacoes();
  const progresso = quadro.progresso();
  elementos.conteudoCaderno.replaceChildren();

  const intro = document.createElement('p');
  intro.className = 'notebook-board-intro';
  intro.textContent = 'Cruze os depoimentos de duas pessoas. Uma conexão correta gera uma nota permanente nas Deduções. Você pode investigar em qualquer ordem.';
  elementos.conteudoCaderno.appendChild(intro);

  const cont = document.createElement('div');
  cont.className = 'notebook-board-progress';
  cont.textContent = 'PROGRESSO DA RECONSTRUÇÃO · ' + progresso.concluidas + ' / ' + progresso.total + ' CONEXÕES (' + progresso.percentual + '%)';
  elementos.conteudoCaderno.appendChild(cont);

  const barra = document.createElement('div');
  barra.className = 'notebook-progress-track';
  const preenchimento = document.createElement('span');
  preenchimento.style.width = progresso.percentual + '%';
  barra.appendChild(preenchimento);
  elementos.conteudoCaderno.appendChild(barra);

  const status = document.createElement('p');
  status.className = 'notebook-board-status';
  status.setAttribute('aria-live', 'polite');
  status.textContent = envolvidos.length < 2
    ? 'Converse com pelo menos duas pessoas para começar a cruzar os relatos.'
    : progresso.reconstruido
      ? 'Reconstrução concluída. As notas também estão disponíveis na aba Deduções.'
      : 'Envolvidos descobertos: ' + envolvidos.length + ' de 10. Selecione duas pessoas abaixo.';
  elementos.conteudoCaderno.appendChild(status);

  const controles = document.createElement('div');
  controles.className = 'notebook-pair-controls';
  const a = document.createElement('select');
  const b = document.createElement('select');
  a.setAttribute('aria-label', 'Primeiro envolvido');
  b.setAttribute('aria-label', 'Segundo envolvido');
  a.add(new Option('Selecione a primeira pessoa', ''));
  b.add(new Option('Selecione a segunda pessoa', ''));
  envolvidos.forEach(p => {
    a.add(new Option(p.nome, p.id));
    b.add(new Option(p.nome, p.id));
  });
  const cruzar = document.createElement('button');
  cruzar.type = 'button';
  cruzar.className = 'notebook-analyze';
  cruzar.textContent = 'CRUZAR INFORMAÇÕES';
  const atualizarBotao = () => {
    cruzar.disabled = envolvidos.length < 2 || progresso.reconstruido || !a.value || !b.value || a.value === b.value;
  };
  a.addEventListener('change', atualizarBotao);
  b.addEventListener('change', atualizarBotao);
  atualizarBotao();
  cruzar.addEventListener('click', () => {
    const resultado = quadro.relacionar(a.value, b.value);
    if (resultado.nova && resultado.registro) {
      investigacao.registrarDeducao(resultado.registro);
      atualizarObjetivo();
      renderizarQuadroDeEnvolvidos();
      const mensagem = document.createElement('p');
      mensagem.className = 'notebook-board-status is-success';
      mensagem.textContent = resultado.mensagem;
      elementos.conteudoCaderno.insertBefore(mensagem, elementos.conteudoCaderno.children[3] || null);
      return;
    }
    status.textContent = resultado.mensagem;
    status.classList.toggle('is-warning', !resultado.sucesso);
  });
  controles.append(a, b, cruzar);
  elementos.conteudoCaderno.appendChild(controles);

  const lista = document.createElement('div');
  lista.className = 'notebook-connection-list';
  if (!relacoes.length) {
    const vazio = document.createElement('p');
    vazio.className = 'notebook-empty';
    vazio.textContent = 'Nenhuma conexão confirmada ainda. Os pares corretos aparecem à medida que você conhece os envolvidos.';
    lista.appendChild(vazio);
  }
  relacoes.forEach((relacao, indice) => {
    const card = document.createElement('article');
    card.className = 'notebook-entry notebook-connection-entry';
    const cat = document.createElement('span');
    cat.className = 'notebook-category';
    cat.textContent = 'NOTA ' + String(indice + 1).padStart(2, '0') + ' · CONEXÃO CONFIRMADA';
    const title = document.createElement('h3');
    title.textContent = relacao.titulo;
    const desc = document.createElement('p');
    desc.textContent = relacao.descricao;
    const pessoas = document.createElement('small');
    pessoas.textContent = 'ENVOLVIDOS: ' + relacao.pessoas.map(id => envolvidos.find(p => p.id === id)?.nome || id).join(' + ');
    card.append(cat, title, desc, pessoas);
    lista.appendChild(card);
  });
  elementos.conteudoCaderno.appendChild(lista);

  const fechar = document.createElement('button');
  fechar.type = 'button';
  fechar.className = 'notebook-analyze notebook-close-case';
  fechar.textContent = progresso.reconstruido ? 'RECONSTRUÇÃO JÁ CONCLUÍDA' : 'RECONSTRUIR A HISTÓRIA DO CASO';
  fechar.disabled = !quadro.podeFecharCaso() || progresso.reconstruido;
  fechar.title = fechar.disabled && !progresso.reconstruido
    ? 'Confirme todas as conexões para reconstruir o caso.'
    : 'Reunir as cinco conexões em uma linha de investigação.';
  fechar.addEventListener('click', () => {
    const resultado = quadro.reconstruirCaso();
    if (!resultado.sucesso) {
      status.textContent = resultado.mensagem;
      return;
    }
    atualizarObjetivo();
    renderizarQuadroDeEnvolvidos();
    elementos.conteudoCaderno.querySelector('.notebook-reconstruction')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  elementos.conteudoCaderno.appendChild(fechar);

  if (progresso.reconstruido) {
    const aviso = document.createElement('p');
    aviso.className = 'notebook-board-status is-success';
    aviso.textContent = 'A reconstrução foi registrada. Continue interrogando os envolvidos e confrontando os depoimentos com as pistas antes de tirar uma conclusão.';
    elementos.conteudoCaderno.appendChild(aviso);

    const resumo = quadro.reconstruirCaso();
    if (resumo.sucesso) {
      const bloco = document.createElement('section');
      bloco.className = 'notebook-reconstruction';
      const titulo = document.createElement('h3');
      titulo.textContent = 'RECONSTRUÇÃO DO CASO · PRIMEIRA ETAPA CONCLUÍDA';
      bloco.appendChild(titulo);
      resumo.slides.forEach(slide => {
        const artigo = document.createElement('article');
        artigo.className = 'notebook-entry';
        const rotulo = document.createElement('span');
        rotulo.className = 'notebook-category';
        rotulo.textContent = slide.kicker;
        const subtitulo = document.createElement('h3');
        subtitulo.textContent = slide.titulo;
        const texto = document.createElement('p');
        texto.textContent = slide.texto;
        artigo.append(rotulo, subtitulo, texto);
        bloco.appendChild(artigo);
      });
      elementos.conteudoCaderno.appendChild(bloco);
    }
  }
  renderizarResumoProgressoCaderno();
}
function analisarPistasSelecionadas() {
  const a = elementos.pistaA.value;
  const b = elementos.pistaB.value;
  if (!a || !b || a === b) {
    elementos.retornoAnalise.textContent = 'Escolha duas pistas diferentes.';
    return;
  }
  const resultado = investigacao.combinar(a, b);
  elementos.retornoAnalise.textContent = resultado.mensagem;
  if (resultado.novaDedução) {
    atualizarObjetivo();
    renderizarCaderno();
  }
}

function abrirPainelDialogo() {
  elementos.painelExploracao.classList.add('is-hidden');
  elementos.areaDialogo.classList.remove('is-hidden');
  elementos.modo.textContent = 'DIÁLOGO';
}

function fecharPainelDialogo() {
  if (noiteEncerrada && cenaAtual === 'quarto-investigacao') return;
  encerrarDialogo();
}

function alternarPausa() {
  if (elementos.jogo.classList.contains('is-hidden')) return;
  const pausado = !elementos.overlayPausa.classList.contains('is-hidden');
  elementos.overlayPausa.classList.toggle('is-hidden', pausado);
  elementos.pausar.setAttribute('aria-label', pausado ? 'Pausar jogo' : 'Retomar jogo');
  if (!pausado) elementos.overlayPausa.querySelector('button')?.focus();
}

function mostrarNarracao(texto) {
  elementos.cartaoDialogo.classList.remove('is-empty');
  abrirPainelDialogo();
  elementos.nomeFalante.textContent = 'NARRAÇÃO';
  elementos.texto.textContent = texto;
  elementos.continuar.disabled = true;
}

function abrirSelecaoCulpado() {
  const pendencias = obterPendenciasAcusacao();
  if (pendencias.length) {
    elementos.retornoAnalise.textContent = 'A acusação ainda não pode ser apresentada. Falta concluir: ' + pendencias.join('; ') + '.';
    atualizarObjetivo();
    return false;
  }
  const dados = desfecho.obterConfiguracaoPublica();
  elementos.listaSuspeitos.replaceChildren();
  elementos.retornoAcusacao.textContent = '';
  elementos.confirmarAcusacao.disabled = !dados;
  elementos.tentarNovamente.classList.add('is-hidden');
  elementos.fecharAcusacao.classList.remove('is-hidden');
  if (!dados) {
    elementos.retornoAcusacao.textContent = 'A etapa de acusação ainda não foi configurada com o roteiro definitivo.';
    elementos.acusacao.classList.remove('is-hidden');
    return false;
  }
  dados.candidatos.forEach(candidato => {
    const label = document.createElement('label');
    label.className = 'culprit-option';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.name = 'suspeito-final'; checkbox.value = candidato.id;
    const retrato = document.createElement('span'); retrato.className = 'culprit-portrait';
    if (candidato.retrato) {
      const imagem = document.createElement('img');
      imagem.src = candidato.retrato; imagem.alt = 'Retrato de ' + candidato.nome;
      imagem.onerror = () => { imagem.remove(); retrato.textContent = candidato.nome.trim().charAt(0).toLocaleUpperCase('pt-BR'); };
      retrato.appendChild(imagem);
    } else { retrato.textContent = candidato.nome.trim().charAt(0).toLocaleUpperCase('pt-BR'); }
    const nome = document.createElement('strong'); nome.textContent = candidato.nome;
    label.append(checkbox, retrato, nome); elementos.listaSuspeitos.appendChild(label);
  });
  elementos.acusacao.classList.remove('is-hidden');
  elementos.confirmarAcusacao.focus();
  return true;
}

function confirmarAcusacaoFinal() {
  const pendencias = obterPendenciasAcusacao();
  if (pendencias.length) {
    elementos.retornoAcusacao.textContent = 'A investigação ainda está incompleta:\n' + pendencias.map(item => '• ' + item).join('\n');
    return;
  }

  const selecionados = [...elementos.listaSuspeitos.querySelectorAll('input[name="suspeito-final"]:checked')].map(item => item.value);
  const resultado = desfecho.avaliarAcusacao(selecionados, { deducoes: investigacao.listarDeducoes().map(item => item.id) });

  if (resultado.motivo === 'acusacao-correta') {
    elementos.acusacao.classList.add('is-hidden');
    exibirSlidesDesfecho(resultado.slides);
    return;
  }

  if (resultado.motivo === 'acusacao-incorreta') {
    const cenaErro = resultado.slides?.[0];
    elementos.retornoAcusacao.textContent = cenaErro
      ? [cenaErro.kicker, cenaErro.titulo, cenaErro.texto].filter(Boolean).join('\n\n')
      : resultado.mensagem;
    elementos.confirmarAcusacao.disabled = true;
    elementos.tentarNovamente.classList.remove('is-hidden');
    elementos.fecharAcusacao.classList.add('is-hidden');
    return;
  }

  elementos.retornoAcusacao.textContent = resultado.mensagem || 'Não foi possível confirmar a acusação.';
}

function voltarAoCheckpointDeAcusacao() {
  if (typeof retornoAposAcusacaoErrada !== 'function') { elementos.retornoAcusacao.textContent = 'O ponto de retorno ainda não foi configurado.'; return; }
  elementos.acusacao.classList.add('is-hidden');
  elementos.fecharAcusacao.classList.remove('is-hidden');
  elementos.confirmarAcusacao.disabled = false;
  elementos.listaSuspeitos.querySelectorAll('input[type="checkbox"]').forEach(item => { item.checked = false; });
  retornoAposAcusacaoErrada();
}

function exibirSlidesDesfecho(slides) {
  if (!Array.isArray(slides) || !slides.length) return;
  slidesDesfechoAtuais = slides; indiceSlideDesfecho = 0;
  elementos.encerramento.classList.remove('is-hidden'); exibirSlideDesfecho();
}

function exibirSlideDesfecho() {
  const slide = slidesDesfechoAtuais[indiceSlideDesfecho];
  if (!slide) {
    // O caso termina de verdade: a investigação sai de cena e os créditos
    // permanecem como tela final até o jogador escolher reiniciar ou sair.
    elementos.encerramento.classList.add('is-hidden');
    elementos.caderno.classList.add('is-hidden');
    elementos.acusacao.classList.add('is-hidden');
    elementos.overlayPausa.classList.add('is-hidden');
    elementos.jogo.classList.add('is-hidden');
    elementos.creditos.classList.remove('is-hidden');
    void elementos.creditos.offsetWidth;
    elementos.creditos.classList.add('credits-entering');
    elementos.creditosMenu.focus();
    return;
  }
  const cartaoFinal = elementos.encerramento.querySelector('.ending-card');
  cartaoFinal.classList.remove('ending-card-entering');
  void cartaoFinal.offsetWidth;
  cartaoFinal.classList.add('ending-card-entering');
  elementos.encerramentoKicker.textContent = slide.kicker || 'HOTEL BELLADONNA';
  elementos.encerramentoTitulo.textContent = slide.titulo;
  elementos.encerramentoTexto.textContent = slide.texto;
  elementos.encerramento.style.backgroundImage = slide.imagem ? 'linear-gradient(rgba(8,8,10,.84), rgba(8,8,10,.9)), url("' + slide.imagem + '")' : '';
  elementos.encerramentoProgresso.textContent = (indiceSlideDesfecho + 1) + ' / ' + slidesDesfechoAtuais.length;
  elementos.encerramentoContinuar.textContent = indiceSlideDesfecho === slidesDesfechoAtuais.length - 1 ? 'FINALIZAR →' : 'PRÓXIMO →';
}

function avancarSlideDesfecho() {
  if (indiceSlideDesfecho < slidesDesfechoAtuais.length - 1) { indiceSlideDesfecho += 1; exibirSlideDesfecho(); }
  else { slidesDesfechoAtuais = []; exibirSlideDesfecho(); }
}

function executarConfronto(idConfronto, idPersonagem, evidenciaId) {
  const resultado = window.hotelGame.confrontar(idConfronto, evidenciaId);
  if (!resultado.sucesso) {
    elementos.retornoAnalise.textContent = resultado.mensagem;
    return;
  }

  atualizarObjetivo();
  const nomes = {
    jaqueline: 'Jaqueline', margaret: 'Margaret', camilo: 'Camilo',
    sullivan: 'Sullivan', thomas: 'Thomas',
    'danni-donna': 'Danni e Donna', snevak: 'Snevak',
    matteo: 'Matteo', jassir: 'Jassir'
  };
  dialogoAtual = [{
    personagem: nomes[idPersonagem] || idPersonagem,
    texto: resultado.resposta
  }];
  indiceDialogo = 0;
  chaveConversaAtual = null;
  exibirFala();
  elementos.continuar.textContent = 'VOLTAR À INVESTIGAÇÃO →';
}

function executarPerguntaInterrogatorio(idPergunta, idPersonagem) {
  const resultado = window.hotelGame.perguntar(idPergunta);
  if (!resultado.sucesso) {
    elementos.retornoAnalise.textContent = resultado.mensagem;
    return;
  }

  const nomes = {
    jaqueline: 'Jaqueline',
    margaret: 'Margaret',
    camilo: 'Camilo',
    sullivan: 'Sullivan',
    thomas: 'Thomas',
    'danni-donna': 'Danni e Donna',
    snevak: 'Snevak',
    matteo: 'Matteo',
    jassir: 'Jassir'
  };
  dialogoAtual = [{
    personagem: nomes[idPersonagem] || idPersonagem,
    texto: resultado.resposta
  }];
  indiceDialogo = 0;
  chaveConversaAtual = null;
  exibirFala();
  elementos.continuar.textContent = 'VOLTAR À INVESTIGAÇÃO →';
}

function iniciarDialogo(idCena, idConversa) {
  const conversas = obterDialogosDaCena(dialogos, idCena);
  const conversa = conversas.find(item => item.id === idConversa);
  if (!conversa || !Array.isArray(conversa.falas) || !conversa.falas.length) return;
  abrirPainelDialogo();
  dialogoAtual = conversa.falas;
  indiceDialogo = 0;
  chaveConversaAtual = `${idCena}:${idConversa}`;
  exibirFala();
}


const registrosDeConversa = {
  'recepcao:jaqueline': {
    id: 'informacao-jaqueline',
    titulo: 'Jaqueline — responsável pela recepção',
    categoria: 'Informação de personagem',
    descricao: 'Jaqueline é responsável pela recepção e informou que pode orientar sobre hóspedes, horários e serviços do hotel.',
    origem: 'Conversa na recepção'
  },
  'salao:margaret': {
    id: 'informacao-margaret',
    titulo: 'Margaret — cantora',
    categoria: 'Informação de personagem',
    descricao: 'Margaret trabalha como cantora e se apresentará no salão. Ela contou que Camilo é seu companheiro e parceiro musical há bastante tempo.',
    origem: 'Conversa no salão de baile'
  },
  'salao:camilo': {
    id: 'informacao-camilo',
    titulo: 'Camilo — trompetista',
    categoria: 'Informação de personagem',
    descricao: 'Camilo toca trompete e acompanha Margaret nas apresentações. Os dois trabalham juntos há anos.',
    origem: 'Conversa no salão de baile'
  },
  'bar:sullivan': {
    id: 'informacao-sullivan',
    titulo: 'Sullivan — responsável pelo bar',
    categoria: 'Informação de personagem',
    descricao: 'Sullivan cuida do bar, serve as bebidas e organiza o balcão durante os eventos.',
    origem: 'Conversa no bar'
  },
  'bar:thomas': {
    id: 'informacao-thomas',
    titulo: 'Thomas — garçom',
    categoria: 'Informação de personagem',
    descricao: 'Thomas trabalha como garçom e circula entre o salão e o bar durante os eventos.',
    origem: 'Conversa no bar'
  },
  'corredor-servico:danni-donna': {
    id: 'informacao-danni-donna',
    titulo: 'Danni e Donna — equipe do hotel',
    categoria: 'Informação de personagens',
    descricao: 'Danni trabalha nas tarefas de apoio do hotel. Donna integra a equipe de limpeza e cuida dos quartos e espaços comuns.',
    origem: 'Conversa no corredor de serviço'
  },
  'cozinha:snevak': {
    id: 'informacao-snevak',
    titulo: 'Snevak — chefe de cozinha',
    categoria: 'Informação de personagem',
    descricao: 'Snevak é o chefe de cozinha e coordena o cardápio, a equipe e os pedidos enviados aos hóspedes.',
    origem: 'Conversa na cozinha'
  },
  'sala-funcionarios:matteo': {
    id: 'informacao-matteo',
    titulo: 'Matteo — responsável pela equipe',
    categoria: 'Informação de personagem',
    descricao: 'Matteo organiza o serviço, confere escalas e distribui tarefas entre os setores do hotel.',
    origem: 'Conversa na sala dos funcionários'
  },
  'jardim:jassir': {
    id: 'informacao-jassir',
    titulo: 'Jassir — responsável pelo jardim',
    categoria: 'Informação de personagem',
    descricao: 'Jassir cuida das plantas e da área externa do Hotel Belladonna.',
    origem: 'Conversa no jardim'
  }
};

function registrarInformacaoDaConversa(chave) {
  const pessoasPorConversa = {'recepcao:jaqueline':['jaqueline'],'salao:margaret':['margaret'],'salao:camilo':['camilo'],'bar:sullivan':['sullivan'],'bar:thomas':['thomas'],'corredor-servico:danni-donna':['danni','donna'],'cozinha:snevak':['snevak'],'sala-funcionarios:matteo':['matteo'],'jardim:jassir':['jassir']};
  quadro.desbloquear(pessoasPorConversa[chave] || []);
  const informacao = registrosDeConversa[chave];
  if (!informacao) return;
  const resultado = investigacao.registrar(informacao);
  if (resultado.nova && !elementos.caderno.classList.contains('is-hidden')) {
    renderizarCaderno();
  }
}

let chaveConversaAtual = null;
let retornoAposAcusacaoErrada = null;
let slidesDesfechoAtuais = [];
let indiceSlideDesfecho = 0;

function avancarDialogo() {
  if (!dialogoAtual.length) return;
  if (indiceDialogo + 1 >= dialogoAtual.length) {
    if (!chaveConversaAtual) {
      encerrarDialogo();
      desenharAcoesDaCena(cenaAtual);
      return;
    }
    if (chaveConversaAtual) {
      conversasConcluidas.add(chaveConversaAtual);
      registrarInformacaoDaConversa(chaveConversaAtual);
    }
    encerrarDialogo();
    desenharAcoesDaCena(cenaAtual);
    atualizarObjetivo();
    return;
  }
  indiceDialogo += 1;
  exibirFala();
}

function idDoPersonagem(nome) {
  return String(nome || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

const configuracaoSprites = {
  jaqueline: { pasta: 'jaqueline', arquivo: 'jaqueline', extensao: 'PNG' },
  margaret: { pasta: 'margaret', arquivo: 'margaret', extensao: 'PNG' },
  camilo: { pasta: 'camilo', arquivo: 'camilo', extensao: 'PNG' },
  // No roteiro a personagem se chama Danni; a pasta enviada está nomeada "dinna".
  danni: { pasta: 'dinna', arquivo: 'dinna', extensao: 'PNG' },
  dinna: { pasta: 'dinna', arquivo: 'dinna', extensao: 'PNG' },
  donna: { pasta: 'donna', arquivo: 'donna', arquivoFalando: 'dona', extensao: 'PNG' },
  jassir: { pasta: 'jassir', arquivo: 'jassir', extensao: 'PNG' },
  matteo: { pasta: 'matteo', arquivo: 'matteo', extensao: 'PNG' },
  snevak: { pasta: 'snevak', arquivo: 'snevak', extensao: 'PNG' },
  sullivan: { pasta: 'sullivan', arquivo: 'sullivan', extensao: 'PNG' },
  thomas: { pasta: 'thomas', arquivo: 'thomas', extensao: 'PNG' },
  investigador: { pasta: 'investigador', arquivo: 'investigador', extensao: 'PNG', extensaoFalando: 'png' }
};

function exibirSpritePersonagem(id, estado = 'parada', nome = '') {
  pararAnimacao();

  const config = configuracaoSprites[id];
  if (!config) {
    elementos.personagem.classList.add('is-hidden');
    elementos.personagem.removeAttribute('src');
    return;
  }

  const extensao = estado === 'falando'
    ? (config.extensaoFalando || config.extensao)
    : config.extensao;
  const arquivoSprite = estado === 'falando' ? (config.arquivoFalando || config.arquivo) : config.arquivo;
  const caminho = `assets/personagens/${config.pasta}/${arquivoSprite}${estado}.${extensao}`;
  const caminhoParado = `assets/personagens/${config.pasta}/${config.arquivo}parada.${config.extensao}`;

  elementos.personagem.onerror = () => {
    if (elementos.personagem.dataset.spritePath !== caminho) return;

    if (estado === 'falando' && caminho !== caminhoParado) {
      elementos.personagem.onerror = () => {
        if (elementos.personagem.dataset.spritePath === caminhoParado) {
          elementos.personagem.classList.add('is-hidden');
          elementos.personagem.removeAttribute('src');
        }
      };
      elementos.personagem.dataset.spritePath = caminhoParado;
      elementos.personagem.src = caminhoParado;
      return;
    }

    elementos.personagem.classList.add('is-hidden');
    elementos.personagem.removeAttribute('src');
  };

  elementos.personagem.dataset.spritePath = caminho;
  elementos.personagem.src = caminho;
  elementos.personagem.alt = nome || id;
  elementos.personagem.classList.toggle('is-new-sprite', !['jaqueline', 'margaret', 'investigador'].includes(id));
  elementos.personagem.classList.remove('is-hidden');
}

function exibirFala() {
  const fala = dialogoAtual[indiceDialogo];
  if (!fala) return;

  abrirPainelDialogo();
  elementos.nomeFalante.textContent = fala.personagem || 'NARRAÇÃO';
  elementos.texto.textContent = fala.texto || '';
  elementos.continuar.disabled = false;

  const personagensComSprite = Object.keys(configuracaoSprites)
    .filter(id => id !== 'investigador');
  const idFalante = idDoPersonagem(fala.personagem);
  const falanteEhPersonagem = personagensComSprite.includes(idFalante);

  if (fala.sprite) {
    elementos.personagem.onerror = null;
    elementos.personagem.dataset.spritePath = fala.sprite;
    elementos.personagem.src = fala.sprite;
    elementos.personagem.alt = fala.personagem || 'Personagem';
    elementos.personagem.classList.toggle('is-new-sprite', !['jaqueline', 'margaret', 'investigador'].includes(idFalante));
    elementos.personagem.classList.remove('is-hidden');
    animarFala(fala.spriteFalando);
    return;
  }

  if (falanteEhPersonagem) {
    exibirSpritePersonagem(idFalante, 'falando', fala.personagem);
    return;
  }

  // Quando o investigador fala, o personagem da conversa permanece visível
  // com o sprite parado, em vez de desaparecer da tela.
  let personagemDaConversa = null;
  for (let i = indiceDialogo - 1; i >= 0; i -= 1) {
    const idAnterior = idDoPersonagem(dialogoAtual[i]?.personagem);
    if (personagensComSprite.includes(idAnterior)) {
      personagemDaConversa = { id: idAnterior, nome: dialogoAtual[i].personagem };
      break;
    }
  }
  if (!personagemDaConversa) {
    for (let i = indiceDialogo + 1; i < dialogoAtual.length; i += 1) {
      const idSeguinte = idDoPersonagem(dialogoAtual[i]?.personagem);
      if (personagensComSprite.includes(idSeguinte)) {
        personagemDaConversa = { id: idSeguinte, nome: dialogoAtual[i].personagem };
        break;
      }
    }
  }

  if (personagemDaConversa) {
    exibirSpritePersonagem(personagemDaConversa.id, 'parada', personagemDaConversa.nome);
  } else {
    elementos.personagem.onerror = null;
    elementos.personagem.dataset.spritePath = '';
    elementos.personagem.classList.add('is-hidden');
    elementos.personagem.removeAttribute('src');
    pararAnimacao();
  }
}

function animarFala(spritesFalando = []) {
  pararAnimacao();
  if (!Array.isArray(spritesFalando) || spritesFalando.length === 0) return;
  let quadro = 0;
  temporizadorAnimacao = window.setInterval(() => {
    const fala = dialogoAtual[indiceDialogo];
    if (!fala || !fala.sprite) return;
    elementos.personagem.src = spritesFalando[quadro % spritesFalando.length];
    quadro += 1;
  }, 260);
}

function pararAnimacao() {
  if (temporizadorAnimacao) {
    window.clearInterval(temporizadorAnimacao);
    temporizadorAnimacao = null;
  }
}

function encerrarDialogo() {
  pararAnimacao();
  dialogoAtual = [];
  indiceDialogo = 0;
  chaveConversaAtual = null;
  elementos.areaDialogo.classList.add('is-hidden');
  elementos.painelExploracao.classList.remove('is-hidden');
  elementos.modo.textContent = 'EXPLORAÇÃO';
  elementos.continuar.textContent = 'PRÓXIMA FALA →';
  elementos.nomeFalante.textContent = '';
  elementos.texto.textContent = '';
  elementos.personagem.onerror = null;
  elementos.personagem.dataset.spritePath = '';
  elementos.personagem.classList.add('is-hidden');
  elementos.personagem.removeAttribute('src');
  elementos.continuar.disabled = true;
  elementos.fecharDialogo.disabled = false;
}

elementos.entrar.addEventListener('click', entrarNoHotel);
elementos.cinematicPular.addEventListener('click', avancarCinematicCrime);
elementos.voltarMenu.addEventListener('click', voltarAoMenu);
elementos.continuar.addEventListener('click', () => {
  if (noiteEncerrada && cenaAtual === 'quarto-investigacao') { iniciarCinematicCrime(); return; }
  avancarDialogo();
});
elementos.fecharDialogo.addEventListener('click', fecharPainelDialogo);
elementos.abrirCaderno.addEventListener('click', abrirCaderno);
elementos.fecharCaderno.addEventListener('click', fecharCaderno);
elementos.caderno.addEventListener('click', evento => {
  if (evento.target === elementos.caderno) fecharCaderno();
});
document.querySelectorAll('[data-notebook-tab]').forEach(botao => {
  botao.addEventListener('click', () => {
    abaCadernoAtual = botao.dataset.notebookTab;
    renderizarCaderno();
  });
});
elementos.analisarPistas.addEventListener('click', analisarPistasSelecionadas);
elementos.pausar.addEventListener('click', alternarPausa);
elementos.continuarPausa.addEventListener('click', alternarPausa);
elementos.menuPausa.addEventListener('click', voltarAoMenu);
elementos.confirmarAcusacao.addEventListener('click', confirmarAcusacaoFinal);
elementos.tentarNovamente.addEventListener('click', voltarAoCheckpointDeAcusacao);
elementos.fecharAcusacao.addEventListener('click', () => elementos.acusacao.classList.add('is-hidden'));
elementos.encerramentoContinuar.addEventListener('click', avancarSlideDesfecho);
elementos.creditosMenu.addEventListener('click', () => {
  elementos.creditos.classList.add('is-hidden');
  elementos.creditos.classList.remove('credits-entering');
  elementos.menu.classList.remove('is-hidden', 'is-leaving');
});
elementos.creditosReiniciar.addEventListener('click', () => {
  elementos.creditos.classList.add('is-hidden');
  elementos.creditos.classList.remove('credits-entering');
  iniciarCinematicIntroducao();
});

document.addEventListener('keydown', evento => {
  if (evento.key === 'Enter') {
    const alvo = evento.target;
    const controleInterativo = alvo instanceof Element &&
      alvo.closest('button, a, input, select, textarea, [contenteditable="true"]');

    // Os próprios botões já avançam por clique/teclado. Evita executar a ação duas vezes.
    if (controleInterativo) return;

    // Não avance cenas ou diálogos enquanto uma janela estiver aberta.
    if (!elementos.caderno.classList.contains('is-hidden') ||
        !elementos.overlayPausa.classList.contains('is-hidden') ||
        !elementos.acusacao.classList.contains('is-hidden') ||
        !elementos.encerramento.classList.contains('is-hidden')) return;

    if (!elementos.cinematic.classList.contains('is-hidden')) {
      avancarCinematicCrime();
      return;
    }
    if (!elementos.continuar.disabled && !elementos.jogo.classList.contains('is-hidden')) {
      avancarDialogo();
    }
  }
  if (evento.key === 'Escape' && !elementos.caderno.classList.contains('is-hidden')) { fecharCaderno(); return; }
  if (evento.key === 'Escape' && !elementos.acusacao.classList.contains('is-hidden')) { elementos.acusacao.classList.add('is-hidden'); return; }
  if (evento.key === 'Escape' && !elementos.encerramento.classList.contains('is-hidden')) return;
  if (evento.key === 'Escape' && !elementos.jogo.classList.contains('is-hidden')) {
    evento.preventDefault();
    if (!elementos.overlayPausa.classList.contains('is-hidden')) alternarPausa();
    else if (!elementos.areaDialogo.classList.contains('is-hidden')) fecharPainelDialogo();
    else alternarPausa();
  }
});

window.hotelGame = {
  carregarCena,
  iniciarDialogo,
  avancarDialogo,
  dormir,
  cenarios,
  get locaisVisitados() { return locaisVisitados; },
  get andarSuperiorLiberado() { return andarSuperiorLiberado; },
  get crimeRevelado() { return crimeRevelado; },
  registrarPista: dados => {
    const resultado = investigacao.registrar(dados);
    if (resultado.nova && !elementos.caderno.classList.contains('is-hidden')) renderizarCaderno();
    return resultado;
  },
  registrarDeducao: dados => {
    const resultado = investigacao.registrarDeducao(dados);
    if (resultado.nova && !elementos.caderno.classList.contains('is-hidden')) renderizarCaderno();
    return resultado;
  },
  combinarPistas: (idA, idB) => investigacao.combinar(idA, idB),
  listarPistas: () => investigacao.listar(),
  listarDeducoes: () => investigacao.listarDeducoes(),
  registrarRelacao: regra => investigacao.adicionarRelacao(regra),
  registrarPergunta: pergunta => interrogatorio.registrarPergunta(pergunta),
  listarPerguntas: personagem => interrogatorio.listarPerguntas(personagem, {
    pistas: investigacao.listar().map(item => item.id),
    deducoes: investigacao.listarDeducoes().map(item => item.id)
  }),
  perguntar: id => {
    const resultado = interrogatorio.perguntar(id, {
      pistas: investigacao.listar().map(item => item.id),
      deducoes: investigacao.listarDeducoes().map(item => item.id)
    });
    if (resultado.sucesso && !resultado.repetida && resultado.registro) {
      const registro = investigacao.registrar(resultado.registro);
      if (registro.nova && !elementos.caderno.classList.contains('is-hidden')) renderizarCaderno();
    }
    return resultado;
  },
  reiniciarInterrogatorio: () => interrogatorio.reiniciar(),
  registrarConfronto: dados => confronto.registrarConfronto(dados),
  listarConfrontos: personagem => confronto.listarConfrontos(personagem, {
    pistas: investigacao.listar().map(item => item.id),
    deducoes: investigacao.listarDeducoes().map(item => item.id)
  }),
  confrontar: (id, evidenciaId) => {
    const resultado = confronto.confrontar(id, evidenciaId, {
      pistas: investigacao.listar().map(item => item.id),
      deducoes: investigacao.listarDeducoes().map(item => item.id)
    });
    if (resultado.sucesso && !resultado.repetido && resultado.registro) {
      const registro = investigacao.registrar(resultado.registro);
      if (registro.nova && !elementos.caderno.classList.contains('is-hidden')) renderizarCaderno();
    }
    return resultado;
  },
  reiniciarConfrontos: () => confronto.reiniciar(),
  configurarDesfecho: (dados, aoErrar) => {
    if (typeof aoErrar !== 'function') {
      throw new Error('Informe a função que restaura o checkpoint após uma acusação incorreta.');
    }
    retornoAposAcusacaoErrada = aoErrar;
    return desfecho.configurar(dados);
  },
  abrirSelecaoCulpado,
  avaliarAcusacao: selecionados => desfecho.avaliarAcusacao(selecionados, {
    deducoes: investigacao.listarDeducoes().map(item => item.id)
  }),
  abrirCaderno

};
