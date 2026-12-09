// Quadro de relações do Hotel Belladonna: as conexões podem ser descobertas em qualquer ordem.
const elenco = [
  ['jaqueline','Jaqueline'],['margaret','Margaret'],['camilo','Camilo'],
  ['sullivan','Sullivan'],['thomas','Thomas'],['danni','Danni'],
  ['donna','Donna'],['snevak','Snevak'],['matteo','Matteo'],['jassir','Jassir']
].map(([id,nome])=>({id,nome}));
const conexoes = [
  {pessoas:['margaret','camilo'],titulo:'Margaret e Camilo — uma parceria sob tensão',descricao:'A relação profissional e pessoal entre os dois era mais próxima do que parecia. A apresentação daquela noite era importante para ambos, mas havia algo que ainda precisavam resolver. Essa ligação estabelece o que estava em jogo antes do ocorrido.'},
  {pessoas:['jaqueline','matteo'],titulo:'Jaqueline e Matteo — o controle da rotina',descricao:'A recepção e a organização dos funcionários tinham acesso a informações diferentes, mas complementares. Horários, circulação e responsabilidades não estavam concentrados em uma única pessoa. É preciso cruzar o que era registrado com o que de fato acontecia.'},
  {pessoas:['danni','donna'],titulo:'Danni e Donna — os corredores de serviço',descricao:'As tarefas de apoio e limpeza faziam as duas circularem por áreas que os hóspedes raramente observavam. Seus relatos ajudam a reconstituir quais espaços estavam acessíveis e como a movimentação interna podia passar despercebida.'},
  {pessoas:['sullivan','thomas'],titulo:'Sullivan e Thomas — o movimento do salão',descricao:'O bar e o salão eram pontos de passagem durante a apresentação. Sullivan observava o balcão; Thomas circulava entre as mesas. Juntos, os dois lados da rotina ajudam a organizar os acontecimentos e comparar os relatos sobre quem esteve por perto.'},
  {pessoas:['snevak','jassir'],titulo:'Snevak e Jassir — os limites do hotel',descricao:'A cozinha e a área externa seguiam rotinas próprias, mas ambas dependiam dos horários e da circulação dos funcionários. Essa conexão amplia a linha do tempo para além dos espaços sociais e ajuda a conferir a movimentação descrita.'}
];
const descobertos=new Set(), confirmadas=new Map();
let casoReconstruido=false;
export function reiniciar(){descobertos.clear();confirmadas.clear();casoReconstruido=false;}
export function desbloquear(ids=[]){ids.forEach(id=>{if(elenco.some(p=>p.id===id))descobertos.add(id);});return listarEnvolvidos();}
export function listarEnvolvidos(){return elenco.filter(p=>descobertos.has(p.id));}
export function listarRelacoes(){return [...confirmadas.values()];}
export function progresso(){return {concluidas:confirmadas.size,total:conexoes.length,percentual:Math.round(confirmadas.size/conexoes.length*100),reconstruido:casoReconstruido};}
export function casoFoiReconstruido(){return casoReconstruido;}
export function relacionar(a,b){
 if(!a||!b)return {sucesso:false,nova:false,mensagem:'Selecione duas pessoas para cruzar as informações.'};
 if(a===b)return {sucesso:false,nova:false,mensagem:'Escolha duas pessoas diferentes.'};
 if(!descobertos.has(a)||!descobertos.has(b))return {sucesso:false,nova:false,mensagem:'Converse com essas pessoas antes de cruzar os relatos.'};
 const regra=conexoes.find(r=>r.pessoas.includes(a)&&r.pessoas.includes(b));
 if(!regra)return {sucesso:false,nova:false,mensagem:'Essas duas informações ainda não formam uma conexão comprovada. Continue investigando e tente outro cruzamento.'};
 const chave=[...regra.pessoas].sort().join('|');
 if(confirmadas.has(chave))return {sucesso:true,nova:false,mensagem:'Essa conexão já está registrada no caderno.'};
 const registro=Object.freeze({id:'relacao-envolvidos-'+chave.replaceAll('|','-'),titulo:regra.titulo,descricao:regra.descricao,pessoas:[...regra.pessoas].sort(),categoria:'Relação entre envolvidos',origem:'Cruzamento de depoimentos no caderno'});
 confirmadas.set(chave,registro);
 return {sucesso:true,nova:true,registro,mensagem:'Conexão confirmada. Uma nova nota foi adicionada às deduções do caderno.'};
}
export function podeFecharCaso(){return confirmadas.size===conexoes.length;}
export function reconstruirCaso(){
 if(!podeFecharCaso())return {sucesso:false,mensagem:'Ainda faltam conexões para reconstruir a história completa.'};
 casoReconstruido=true;
 return {sucesso:true,slides:[
  {kicker:'HOTEL BELLADONNA · RECONSTRUÇÃO',titulo:'As peças começam a se encaixar',texto:'A morte de Camilo não pode ser entendida olhando apenas para o quarto. A apresentação, a relação entre Camilo e Margaret e a rotina do hotel formam o primeiro pedaço da história. O vínculo entre os dois explica o contexto daquela noite, mas não prova, por si só, responsabilidade de ninguém.'},
  {kicker:'A LINHA DO TEMPO',titulo:'Cada setor guardava uma parte',texto:'Os registros da recepção e da coordenação precisam ser lidos junto aos relatos de quem circulava pelo salão, pelo bar e pelos corredores de serviço. A cozinha e a área externa completam o mapa de circulação. Cada depoimento cobre apenas uma parte; as conexões ajudam a localizar contradições e lacunas, sem transformar rotina em prova.'},
  {kicker:'CASO RECONSTRUÍDO',titulo:'O silêncio também fazia parte da história',texto:'A primeira reconstrução está concluída: agora existe um quadro coerente das relações, das funções e dos caminhos possíveis dentro do hotel. Ainda faltam provas materiais e depoimentos confrontados para sustentar uma acusação. O próximo passo é voltar aos envolvidos, testar as versões com as evidências e só então decidir quem deve responder pelo ocorrido.'}
 ]};
}
