'use strict';

// Temas atuais (esportes e artes), conjunto A escolhido pelo Felipe em
// 25/12/2026. Os temas originais do PIM (2023) ficam só como histórico:
// visitas antigas, sem snapshot de nome, são exibidas com os nomes da época.
const TEMAS = [
  { id: 1, icone: '⚽', categoria: 'Esporte', sessao: [19, 30], titulo: 'Copa do Mundo Feminina 2027 no Brasil',
    descricao: 'O Brasil recebe o maior torneio do futebol feminino: seleções, craques e a torcida empurrando a nossa seleção em casa.',
    imersao: 'Você dentro do evento: entrar em campo na Copa Feminina 2027, no meio da torcida empurrando a seleção brasileira em casa.',
    dentro: { papel: 'Integrante da torcida brasileira, dentro da arquibancada imersiva',
              vive: 'Na sessão, você entra no clima do estádio: cantos da torcida ao redor, telões por todos os lados e a sensação de empurrar a seleção em casa, como quem faz parte do jogo — não só assiste.' },
    opinioes: ['Acompanho o futebol feminino e já estou na torcida pela seleção brasileira.',
               'Assisto aos grandes jogos e quero viver uma Copa no Brasil de perto.',
               'Estou começando a acompanhar agora e quero conhecer melhor as seleções.'] },
  { id: 2, icone: '🏅', categoria: 'Esporte', sessao: [18, 0], titulo: 'Olimpíadas Los Angeles 2028',
    descricao: 'A próxima edição dos Jogos Olímpicos: modalidades clássicas, novas provas e os atletas que vão brilhar em Los Angeles.',
    imersao: 'Você dentro do evento: pisar na pista de Los Angeles 2028 e sentir a largada ao lado dos atletas olímpicos.',
    dentro: { papel: 'Atleta por um dia, na pista de Los Angeles 2028',
              vive: 'Na sessão, você pisa na pista, ouve o tiro de largada e sente a prova ao lado dos atletas olímpicos, como integrante da delegação — não só da arquibancada.' },
    opinioes: ['Acompanho a Olimpíada inteira, do primeiro ao último dia.',
               'Assisto apenas às principais modalidades, pela TV e pela internet.',
               'Não consigo arrumar tempo para assistir e encaixar na minha rotina.'] },
  { id: 3, icone: '🎨', categoria: 'Artes', sessao: [20, 0], titulo: 'Arte Urbana e Grafite',
    descricao: 'Grafite, muralismo, stencil e lambe-lambe: a arte que toma os muros da cidade e conta a história de quem vive nela.',
    imersao: 'Você dentro do evento: pegar a lata de spray e deixar sua marca no muro, junto dos artistas da cidade.',
    dentro: { papel: 'Artista da cidade, de lata de spray na mão',
              vive: 'Na sessão, você escolhe as cores, testa o traço e deixa sua marca no muro coletivo, junto dos artistas — sua arte passa a fazer parte da exposição, não só o seu olhar.' },
    opinioes: ['Adoro arte urbana e sempre reparo nos grafites e murais da cidade.',
               'Curto quando vejo, mas não acompanho os artistas e eventos.',
               'Não entendo muito sobre o assunto e estou visitando para conhecer.'] },
  { id: 4, icone: '🎬', categoria: 'Artes', sessao: [21, 0], titulo: 'Cinema Brasileiro Contemporâneo',
    descricao: 'O cinema brasileiro de hoje: dramas, comédias, suspenses e documentários que estão levando o Brasil para as telas do mundo.',
    imersao: 'Você dentro do evento: sair da poltrona e entrar em cena, como parte do elenco do cinema brasileiro de hoje.',
    dentro: { papel: 'Parte do elenco, entre a cena e os bastidores',
              vive: 'Na sessão, você sai da poltrona e entra em cena: claquete, bastidores e a sensação de estar dentro do filme brasileiro — integrante da história, não só espectador.' },
    opinioes: ['Assisto a muitos filmes brasileiros e acompanho os lançamentos.',
               'Vejo os mais comentados, principalmente quando todo mundo está falando.',
               'Quase não assisto a cinema brasileiro e quero começar a conhecer.'] },
];

// Temas originais do sistema em C (2023), só para exibir visitas antigas.
const TEMAS_ANTIGOS = {
  1: { titulo: '100 anos da Semana de Arte Moderna',
       opinioes: ['Gosto bastante de cultura e sempre procuro me manter informado sobre os eventos.',
                  'Não acompanho muitos eventos de arte, mas visito sempre que possível.',
                  'Não entendo muito sobre o assunto; me indicaram e estou visitando pela primeira vez.'] },
  2: { titulo: '150 anos de Santos Dumont',
       opinioes: ['Gosto bastante da história da aviação e acompanho todos os eventos e exposições.',
                  'Gosto dos meios de transporte em geral e acompanho todos os eventos do tipo.',
                  'Sou de uma época mais recente, mas por influência de parentes fui pegando gosto pela história de Santos Dumont.'] },
  3: { titulo: 'Jogos Olímpicos de Paris 2024',
       opinioes: ['Gosto bastante de praticar esportes e acompanho a Olimpíada inteira.',
                  'Acompanho apenas os principais esportes, pela TV e pela internet.',
                  'Não consigo arrumar tempo para assistir e encaixar na minha rotina.'] },
  4: { titulo: '20ª Semana Nacional de Ciência e Tecnologia',
       opinioes: ['Gosto bastante do universo de tecnologia em geral.',
                  'Não sou da área, mas por hobby acompanho sempre que possível.',
                  'Não entendo muito sobre o assunto e estou começando a acompanhar para aprender aos poucos.'] },
};

const INGRESSOS = { 1: 'Integral — R$ 49,90', 2: 'Meia-entrada — R$ 24,90', 3: 'Isenta — R$ 0,00' };
const PRECOS = { 1: 49.9, 2: 24.9, 3: 0 };
// Desconto exibido no resumo, fechando exato no total cobrado: a meia é
// R$ 24,90 (preço mantido do projeto), então o abatimento é R$ 25,00.
const DESCONTOS = { 1: 0, 2: 25, 3: 49.9 };
const DESCONTO_ROTULOS = { 1: 'Desconto', 2: 'Desconto de meia-entrada', 3: 'Desconto de isenção' };
// Formas de pagamento no padrão Leaf Tech; isenta nova grava 'dinheiro'
// com total R$ 0,00. 'isento' só aparece em registro antigo, e registro
// antigo sem o campo aparece como "Não informado".
const PAGAMENTOS = { dinheiro: 'Dinheiro', debito: 'Débito', credito: 'Crédito', pix: 'PIX', isento: 'Isento' };
// Documento nacional opcional do cadastro: pré-preenche a compra e sai
// no PDF do próprio cliente. Número completo fica só em memória nesta
// página (nunca em localStorage nem em listagens, onde vai mascarado).
const ROTULOS_DOCUMENTO = { cpf: 'CPF', rg: 'RG', cnh: 'CNH', passaporte: 'Passaporte' };
let meuDocumento = null; // { tipo, numero, mascarado } do dono logado
const normalizarDoc = (tipo, numero) => (tipo === 'cpf' || tipo === 'cnh')
  ? String(numero || '').replace(/\D/g, '')
  : String(numero || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
function documentoValido(tipo, numeroBruto) {
  if (!String(numeroBruto || '').trim()) return true; // opcional: em branco sempre funciona
  if (!ROTULOS_DOCUMENTO[tipo]) return false;
  const n = normalizarDoc(tipo, numeroBruto);
  // Projeto demonstrativo: documento pode ser fictício, então só o formato
  // é exigido (sem dígito verificador) — numeração de teste não trava.
  if (tipo === 'cpf' || tipo === 'cnh') return /^\d{11}$/.test(n);
  return tipo === 'rg' ? /^[A-Z0-9]{3,14}$/.test(n) : /^[A-Z0-9]{4,12}$/.test(n);
}
const formatarDocumento = (tipo, numero) => {
  const n = normalizarDoc(tipo, numero);
  return tipo === 'cpf' && n.length === 11
    ? `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6, 9)}-${n.slice(9)}` : n;
};
const mascararDocumento = (tipo, numero) => {
  const n = normalizarDoc(tipo, numero);
  if (!n) return '';
  return tipo === 'cpf' && n.length === 11
    ? `•••.•••.•••-${n.slice(-2)}` : `${'•'.repeat(Math.max(3, n.length - 2))}${n.slice(-2)}`;
};
const rotuloPagamento = (r) =>
  PAGAMENTOS[r.formaPagamento] || (Number(r.ingresso) === 3 ? 'Isento' : 'Não informado');
const formatarReais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const API = 'https://museu-do-futuro-backend.onrender.com';
const CHAVES = {
  token: 'museu-futuro-token',
  nome: 'museu-futuro-nome',
  email: 'museu-futuro-email',
};

const $ = (s) => document.querySelector(s);
const temaPorId = (id) => TEMAS.find((t) => t.id === Number(id));
const escapar = (v) => String(v ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const formatarData = (r) => {
  const d = r && r.createdAt ? new Date(r.createdAt) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleString('pt-BR') : (r && r.data) || '';
};
// Nome do tema de um registro: snapshot da época; sem snapshot, nome antigo.
const nomeTemaRegistro = (r) =>
  r.temaNome || (TEMAS_ANTIGOS[r.tema] ? TEMAS_ANTIGOS[r.tema].titulo : String(r.tema));
const iconeTemaRegistro = (r) => {
  const atual = temaPorId(r.tema);
  return r.temaNome && atual && atual.titulo === r.temaNome ? `${atual.icone} ` : '';
};
// ---------- sessão ----------
const sessao = () => ({
  token: localStorage.getItem(CHAVES.token) || '',
  nome: localStorage.getItem(CHAVES.nome) || '',
  email: localStorage.getItem(CHAVES.email) || '',
});
function salvarSessao(dados) {
  const cliente = dados.cliente || {};
  localStorage.setItem(CHAVES.token, dados.token || '');
  // Site público é só do cliente: nenhum papel de gestor é guardado aqui.
  // O acesso de gestor existe somente no espaço museu-do-futuro.
  localStorage.removeItem('museu-futuro-perfil');
  localStorage.setItem(CHAVES.nome, cliente.nome || '');
  localStorage.setItem(CHAVES.email, cliente.email || '');
  meuDocumento = cliente.documentoTipo
    ? { tipo: cliente.documentoTipo, numero: cliente.documentoNumero || '',
        mascarado: cliente.documentoMascarado || mascararDocumento(cliente.documentoTipo, cliente.documentoNumero) }
    : null;
  preencherDocumento();
}
function limparSessao() {
  Object.values(CHAVES).forEach((k) => localStorage.removeItem(k));
  meuDocumento = null;
}

// Pré-preenche compra e perfil com o documento do cadastro (sem redigitar).
function preencherDocumento() {
  const tipo = meuDocumento ? meuDocumento.tipo : '';
  const numero = meuDocumento ? formatarDocumento(meuDocumento.tipo, meuDocumento.numero) : '';
  for (const prefixo of ['compra', 'perfil']) {
    const sel = $(`#${prefixo}-doc-tipo`);
    const campo = $(`#${prefixo}-doc-numero`);
    if (sel) sel.value = tipo;
    if (campo) campo.value = numero;
  }
  const atual = $('#documento-atual');
  if (atual) atual.textContent = meuDocumento
    ? `Documento cadastrado: ${ROTULOS_DOCUMENTO[meuDocumento.tipo]} ${meuDocumento.mascarado}. Para trocar, informe o novo abaixo.`
    : 'Nenhum documento cadastrado ainda. Complete aqui ou na compra, sem travar nada.';
  const nota = $('#nota-documento-compra');
  if (nota) nota.textContent = meuDocumento
    ? 'Pré-preenchido do seu cadastro. Confira antes de finalizar; ele sai no seu ingresso em PDF.'
    : 'Opcional: pode deixar em branco, ou usar um documento fictício de teste para sair no PDF. Não precisa ser o seu documento real.';
}

// Conta já logada ao abrir a página: busca o documento do dono.
async function carregarMeuDocumento() {
  if (!sessao().token) return;
  try {
    const dados = await api('/api/meu-perfil', { autenticado: true });
    const c = dados.cliente || {};
    meuDocumento = c.documentoTipo
      ? { tipo: c.documentoTipo, numero: c.documentoNumero || '',
          mascarado: c.documentoMascarado || mascararDocumento(c.documentoTipo, c.documentoNumero) }
      : null;
    preencherDocumento();
  } catch (_e) { /* sem documento pré-preenchido; fluxo segue */ }
}

// ---------- API (Render gratuito dorme: acorda antes, sem repetir POST) ----------
let servidorAcordadoAte = 0;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function acordarServidor(aoEsperar) {
  if (Date.now() < servidorAcordadoAte) return;
  // Avisa já no início: login/cadastro/recuperação mostram a espera
  // enquanto o Render gratuito acorda, sem repetir nenhum POST.
  if (aoEsperar) aoEsperar();
  for (let tentativa = 1; tentativa <= 8; tentativa++) {
    try {
      const ctrl = new AbortController();
      const limite = setTimeout(() => ctrl.abort(), 20000);
      const resp = await fetch(`${API}/api/health`, { signal: ctrl.signal });
      clearTimeout(limite);
      if (resp.ok) {
        servidorAcordadoAte = Date.now() + 5 * 60 * 1000;
        return;
      }
    } catch (_e) { /* servidor ainda acordando */ }
    if (aoEsperar) aoEsperar();
    await esperar(3000);
  }
  throw new Error('O servidor está demorando para acordar. Tente de novo em instantes.');
}

async function api(caminho, { metodo = 'GET', corpo, autenticado = false, aoEsperar } = {}) {
  await acordarServidor(aoEsperar);
  const cabecalhos = { 'Content-Type': 'application/json' };
  if (autenticado) cabecalhos.Authorization = `Bearer ${sessao().token}`;
  let resp;
  try {
    resp = await fetch(`${API}${caminho}`, {
      method: metodo,
      headers: cabecalhos,
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });
  } catch (_e) {
    throw new Error('Não foi possível falar com o servidor. Confira sua conexão e tente de novo.');
  }
  servidorAcordadoAte = Date.now() + 5 * 60 * 1000;
  const dados = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const erro = new Error(dados.erro || 'Algo deu errado. Tente de novo.');
    erro.status = resp.status;
    throw erro;
  }
  return dados;
}

// Próxima sessão fictícia: próximo sábado à noite (pico de demanda de
// cinema), no horário do tema. Se hoje é sábado e ainda não chegou a hora,
// é hoje; senão, o sábado seguinte. É exemplo, não venda real de sessão.
function proximaSessao(tema, agora = new Date()) {
  const [hora, minuto] = tema.sessao;
  const sessao = new Date(agora);
  sessao.setHours(hora, minuto, 0, 0);
  let diasAteSabado = (6 - agora.getDay() + 7) % 7;
  if (diasAteSabado === 0 && agora >= sessao) diasAteSabado = 7;
  sessao.setDate(sessao.getDate() + diasAteSabado);
  const dia = sessao.toLocaleDateString('pt-BR', { weekday: 'long' });
  const data = sessao.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const horario = sessao.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `${dia}, ${data} às ${horario}`;
}

// ---------- temas, compra e enquetes ----------
let enquetes = []; // resultado vindo da API, com meuVoto quando logado
let minhasVisitas = null;
// Fluxo guiado (pedido do Felipe): o campo "Tema da visita" mora em
// "Temas em exposição" — as bolinhas dos 4 temas são a escolha, sem
// seletor duplicado no formulário. Marcar a bolinha exibe, nesse mesmo
// campo e condicionada à escolha, somente a enquete dele, seguida do
// bloco "Você dentro do evento" no mesmo quadro → votar →
// "Continuar a compra" volta ao formulário, que só mostra o tema
// escolhido em resumo somente leitura. Votação obrigatória
// (decisão do Felipe, 26/12/2026): finalizar exige voto registrado
// na enquete do tema escolhido; trocar o tema exige voto no novo.
let temaSelecionadoCompra = null;
let vendidosPorTema = {};
let votandoTema = null;

function enqueteDoTema(tema) {
  return enquetes.find((e) => e.tema === Number(tema)) || null;
}
function votouNoTema(tema) {
  const enquete = enqueteDoTema(tema);
  return Boolean(enquete && enquete.meuVoto);
}

function atualizarTemasExibidos() {
  const orientacao = $('#temas-orientacao');
  if (orientacao) {
    const logado = Boolean(sessao().token);
    orientacao.hidden = logado && Boolean(temaSelecionadoCompra);
    orientacao.innerHTML = logado
      ? 'Este é o campo do tema da visita: marque a bolinha do tema que você deseja comprar — a enquete “Sua voz no evento” aparece aqui mesmo, somente a do tema escolhido. <strong>Vote para continuar — faz parte da experiência</strong> (o voto é necessário para concluir a compra de demonstração).'
      : 'Vitrine da exposição: veja os temas, preços e a próxima sessão fictícia sem precisar de conta. Para votar na enquete e comprar o ingresso fictício, <a href="#conta">crie uma conta grátis ou entre</a>.';
  }
  TEMAS.forEach((t) => {
    const selecionado = temaSelecionadoCompra === t.id;
    const cartao = $(`#cartao-tema-${t.id}`);
    if (cartao) cartao.classList.toggle('selecionado', selecionado);
    const caixa = $(`#enquete-${t.id}`);
    if (caixa) caixa.hidden = !selecionado;
    const dentro = $(`#dentro-evento-${t.id}`);
    if (dentro) dentro.hidden = !selecionado;
    document.querySelectorAll(`input[name=tema-exposicao][value="${t.id}"]`)
      .forEach((r) => { r.checked = selecionado; });
  });
  atualizarResumoTema();
}

// Formulário sem seletor duplicado: só o tema escolhido, somente leitura.
function atualizarResumoTema() {
  const resumo = $('#tema-escolhido');
  if (!resumo) return;
  const tema = temaSelecionadoCompra ? temaPorId(temaSelecionadoCompra) : null;
  if (tema) {
    resumo.innerHTML = `Tema da visita: <strong>${tema.icone} ${escapar(tema.titulo)}</strong>`;
  } else {
    resumo.innerHTML = 'Nenhum tema escolhido ainda — marque a bolinha do tema em <a href="#temas">Temas em exposição</a>.';
  }
  const trocar = $('#trocar-tema-wrap');
  if (trocar) trocar.hidden = !tema;
  const notaVoto = $('#nota-voto-obrigatorio');
  if (notaVoto) {
    notaVoto.innerHTML = !tema
      ? 'Vote para continuar — faz parte da experiência: o voto na enquete “Sua voz no evento” do tema escolhido, em Temas em exposição, é necessário para concluir a compra de demonstração.'
      : votouNoTema(tema.id)
        ? '🗳️ Voto registrado ✔ — você já pode continuar a compra. Para trocar o voto, volte a Temas em exposição.'
        : `🗳️ <strong>Vote para continuar — faz parte da experiência:</strong> vote na enquete “Sua voz no evento” de ${escapar(tema.titulo)} em <a href="#temas">Temas em exposição</a> (o voto é necessário para concluir a compra de demonstração).`;
  }
}

function selecionarTema(id) {
  temaSelecionadoCompra = Number(id);
  montarOpinioes(temaPorId(id));
  atualizarTemasExibidos();
  desenharEnquetes();
  // A enquete abre dentro do cartão, abaixo da dobra: rola até ela e
  // destaca, para o visitante perceber que ela apareceu.
  const caixa = $(`#enquete-${temaSelecionadoCompra}`);
  if (caixa && !caixa.hidden) {
    caixa.classList.remove('destaque-enquete');
    void caixa.offsetWidth; // reinicia a animação de destaque
    caixa.classList.add('destaque-enquete');
    setTimeout(() => caixa.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  }
}

function montarTemas() {
  const logado = Boolean(sessao().token);
  if (!logado) temaSelecionadoCompra = null; // vitrine: sem seleção/enquete
  $('#grade-temas').innerHTML = TEMAS.map((t) =>
    `<article class="cartao" id="cartao-tema-${t.id}">` +
    (logado
      ? `<label class="opcao selecao-tema"><input type="radio" name="tema-exposicao" value="${t.id}"> Tema da visita — quero comprar este tema</label>`
      : '') +
    `<div class="icone">${t.icone}</div>` +
    `<span class="categoria">${escapar(t.categoria)}</span>` +
    `<h3>${escapar(t.titulo)}</h3><p>${escapar(t.descricao)}</p>` +
    `<p class="imersao">✨ ${escapar(t.imersao)}</p>` +
    `<p class="tema-info">🎟️ <strong id="vendidos-tema-${t.id}">${Number(vendidosPorTema[t.id]) || 0}</strong> ingresso(s) de demonstração emitidos<br>` +
    `🕢 Próxima sessão (fictícia): ${escapar(proximaSessao(t))}</p>` +
    (logado ? '' :
      `<p class="preco-vitrine">Integral <strong>${formatarReais(PRECOS[1])}</strong> · Meia <strong>${formatarReais(PRECOS[2])}</strong> · Isenta <strong>${formatarReais(PRECOS[3])}</strong></p>` +
      `<p class="nota">Meia: quem tem direito por lei (ex.: estudantes e idosos). Isenta: públicos isentos previstos (ex.: crianças pequenas e pessoas com deficiência). Na demonstração, sem comprovação.</p>` +
      `<p class="cta-vitrine"><a class="botao-secundario" href="#conta">Cadastrar / entrar para votar e comprar</a></p>`) +
    `<div class="enquete" id="enquete-${t.id}" hidden><p class="nota">Carregando enquete...</p></div>` +
    // Mesmo quadro, logo depois de "Sua voz no evento": só no tema
    // selecionado, trocando apenas as informações de cada tema.
    `<div class="dentro-evento" id="dentro-evento-${t.id}" hidden>` +
    `<h4>🎭 Você dentro do evento</h4>` +
    `<p><strong>Seu papel:</strong> ${escapar(t.dentro.papel)}.</p>` +
    `<p>${escapar(t.dentro.vive)}</p>` +
    `<p class="nota">🕢 Próxima sessão (fictícia): ${escapar(proximaSessao(t))}</p></div></article>`).join('');
  document.querySelectorAll('input[name=tema-exposicao]').forEach((r) =>
    r.addEventListener('change', () => selecionarTema(r.value)));
  atualizarTemasExibidos();
  if (enquetes.length) desenharEnquetes();
}

function montarOpinioes(tema) {
  $('#bloco-opiniao').hidden = false;
  $('#pergunta-opiniao').textContent = `${tema.imersao} O que você acha e conhece sobre o tema?`;
  $('#opcoes-opiniao').innerHTML = tema.opinioes.map((o, i) =>
    `<label class="opcao"><input type="radio" name="opiniao" value="${i + 1}"> ${escapar(o)}</label>`).join('');
}

function desenharEnquete(enquete) {
  const caixa = $(`#enquete-${enquete.tema}`);
  if (!caixa) return;
  const logado = Boolean(sessao().token);
  const jaVotou = Boolean(enquete.meuVoto);
  const liberada = temaSelecionadoCompra === enquete.tema;
  const opcoes = enquete.opcoes.map((o) => {
    const minha = enquete.meuVoto === o.opcao;
    const resultado = jaVotou
      ? `<span class="enquete-barra"><span style="width:${Math.min(100, Math.max(0, Number(o.percentual) || 0))}%"></span></span>` +
        `<span class="enquete-pct">${Number(o.votos) || 0} voto(s)</span>`
      : '';
    return `<button type="button" class="enquete-opcao${minha ? ' minha' : ''}" ` +
      `data-tema="${Number(enquete.tema) || 0}" data-opcao="${Number(o.opcao) || 0}" aria-pressed="${minha}"${liberada ? '' : ' disabled'}>` +
      `<span class="enquete-texto">${minha ? '✔ ' : ''}${escapar(o.texto)}</span>${resultado}</button>`;
  }).join('');
  const rodape = !liberada
    ? `🔒 ${Number(enquete.totalVotos) || 0} voto(s) · marque a bolinha deste tema aqui em “Temas em exposição” para liberar sua voz no evento${jaVotou ? ' e trocar seu voto' : ''}`
    : !logado
      ? `${Number(enquete.totalVotos) || 0} voto(s) · tema selecionado ✔ · <a href="#conta">entre na sua conta</a> para votar — vote para continuar, faz parte da experiência`
      : jaVotou
        ? `${Number(enquete.totalVotos) || 0} voto(s) · voto registrado ✔ você já pode continuar · toque em outra opção para trocar seu voto`
        : `${Number(enquete.totalVotos) || 0} voto(s) · <strong>vote para continuar — faz parte da experiência</strong> · toque numa opção para votar`;
  // Sequência do fluxo: já votou (agora ou antes) → botão para seguir à compra.
  const continuar = jaVotou && liberada
    ? '<button type="button" class="botao continuar-compra">Continuar a compra →</button>'
    : '';
  caixa.innerHTML =
    `<h4>🗳️ Sua voz no evento</h4><p class="nota">${escapar(enquete.pergunta)}</p>${opcoes}` +
    `<p class="nota enquete-rodape">${rodape}</p>${continuar}<p class="erro" hidden></p>`;
  caixa.querySelectorAll('.enquete-opcao').forEach((btn) =>
    btn.addEventListener('click', () => votar(enquete.tema, Number(btn.dataset.opcao), caixa)));
  const btnContinuar = caixa.querySelector('.continuar-compra');
  if (btnContinuar) btnContinuar.addEventListener('click', () => {
    // Nunca salta escolha: vai à primeira faltante (tipo → perfil →
    // pagamento), para ninguém ver "Finalizar" sem ter escolhido o tipo.
    const ingresso = document.querySelector('input[name=ingresso]:checked');
    const opiniao = document.querySelector('input[name=opiniao]:checked');
    if (!ingresso) {
      $('#bloco-tipo').scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.querySelector('input[name=ingresso]')?.focus({ preventScroll: true });
    } else if (!opiniao && !$('#bloco-opiniao').hidden) {
      $('#bloco-opiniao').scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.querySelector('input[name=opiniao]')?.focus({ preventScroll: true });
    } else {
      $('#bloco-pagamento').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const pagamento = document.querySelector('input[name=pagamento]:checked:not(:disabled)') ||
        document.querySelector('input[name=pagamento]:not(:disabled)');
      if (pagamento) pagamento.focus({ preventScroll: true });
    }
  });
}

function desenharEnquetes() {
  enquetes.forEach(desenharEnquete);
  atualizarResumoTema();
  atualizarEstatisticasPerfil();
}

async function carregarVendidos() {
  try {
    const contagem = await api('/api/temas/vendidos');
    contagem.forEach((c) => {
      vendidosPorTema[c.tema] = c.vendidos;
      const el = $(`#vendidos-tema-${c.tema}`);
      if (el) el.textContent = c.vendidos;
    });
  } catch (_e) { /* mantém o traço até recarregar */ }
}

async function carregarEnquetes() {
  try {
    enquetes = await api('/api/enquetes', { autenticado: Boolean(sessao().token) });
    desenharEnquetes();
  } catch (_e) {
    TEMAS.forEach((t) => {
      const caixa = $(`#enquete-${t.id}`);
      if (caixa) caixa.innerHTML = '<p class="nota">Enquete indisponível agora. Recarregue a página.</p>';
    });
  }
}

async function votar(tema, opcao, caixa) {
  if (temaSelecionadoCompra !== tema) {
    $('#temas').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (!sessao().token) {
    $('#conta').scrollIntoView({ behavior: 'smooth' });
    mostrarMsgConta('Entre na sua conta para votar nas enquetes.');
    return;
  }
  const botoes = caixa.querySelectorAll('.enquete-opcao');
  const erro = caixa.querySelector('.erro');
  votandoTema = tema;
  botoes.forEach((b) => { b.disabled = true; });
  erro.hidden = true;
  try {
    // Upsert no servidor: repetir/trocar nunca duplica o voto.
    const dados = await api(`/api/enquetes/${tema}/voto`, {
      metodo: 'POST', autenticado: true, corpo: { opcao },
    });
    enquetes = enquetes.map((e) => (e.tema === tema ? dados.enquete : e));
    desenharEnquetes();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); }
    botoes.forEach((b) => { b.disabled = false; });
    erro.textContent = e.message;
    erro.hidden = false;
  } finally {
    votandoTema = null;
  }
}

// ---------- conta ----------
let modoConta = 'entrar'; // entrar | cadastrar | recuperar

function mostrarErroConta(msg) {
  const erro = $('#erro-conta');
  erro.textContent = msg || '';
  erro.hidden = !msg;
}
function mostrarMsgConta(msg) {
  const el = $('#msg-conta');
  el.textContent = msg || '';
  el.hidden = !msg;
}

function definirModoConta(modo) {
  modoConta = modo;
  mostrarErroConta('');
  mostrarMsgConta('');
  $('#campo-nome').hidden = modo !== 'cadastrar';
  $('#campo-documento').hidden = modo !== 'cadastrar';
  const faixaDemo = $('#faixa-demo-cadastro');
  if (faixaDemo) faixaDemo.hidden = modo !== 'cadastrar';
  $('#campo-senha').hidden = modo === 'recuperar';
  $('#conta-senha').autocomplete = modo === 'cadastrar' ? 'new-password' : 'current-password';
  $('#btn-conta').textContent =
    modo === 'cadastrar' ? 'Criar conta' :
    modo === 'recuperar' ? 'Enviar link de recuperação' : 'Entrar';
  $('#alternar-conta').textContent =
    modo === 'entrar' ? 'Ainda não tem conta? Cadastre-se' : 'Já tem conta? Entrar';
  $('#link-recuperar').hidden = modo === 'recuperar';
}

// ---------- tela de perfil (estilo Football Predict) ----------
let perfilAberto = false;

function iniciais(nome) {
  const partes = String(nome || '').trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '?';
  return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase();
}

function atualizarEstatisticasPerfil() {
  const carregando = $('#perfil-carregando');
  if (carregando) carregando.hidden = Boolean(minhasVisitas);
  if (!minhasVisitas) return;
  $('#stat-visitas').textContent = minhasVisitas.length;
  $('#stat-temas').textContent =
    new Set(minhasVisitas.map((r) => nomeTemaRegistro(r))).size;
  $('#stat-enquetes').textContent = enquetes.filter((e) => e.meuVoto).length;
  const total = minhasVisitas.reduce((soma, r) => soma + (PRECOS[r.ingresso] || 0), 0);
  $('#stat-investido').textContent =
    total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Visibilidade por estado: deslogado vê a tela de entrada acolhedora,
// a vitrine de temas (preços e sessão fictícia, sem votar/comprar),
// login/cadastro/recuperar senha e privacidade. Logado, o fluxo atual
// do cliente continua. Gestor não aparece no site em nenhum estado.
function aplicarVisibilidade() {
  const logado = Boolean(sessao().token);
  document.body.classList.toggle('deslogado', !logado);
  $('#link-temas').hidden = false;
  $('#link-comprar').hidden = !logado;
  const visiveis = !logado
    ? ['hero-entrada', 'temas', 'conta', 'privacidade']
    : perfilAberto
      ? ['perfil', 'privacidade']
      : ['hero-museu', 'temas', 'comprar', 'privacidade'];
  document.querySelectorAll('main > section').forEach((secao) => {
    secao.hidden = !visiveis.includes(secao.id);
  });
}

function mostrarPerfil() {
  const s = sessao();
  if (!s.token) return;
  perfilAberto = true;
  aplicarVisibilidade();
  $('#perfil-avatar').textContent = iniciais(s.nome);
  $('#perfil-nome').textContent = s.nome || 'Meu perfil';
  $('#perfil-email').textContent = s.email;
  $('#perfil-selo').textContent = 'Cliente';
  atualizarEstatisticasPerfil();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fecharPerfil(destino) {
  perfilAberto = false;
  aplicarVisibilidade();
  const alvo = destino && !$(destino).hidden ? $(destino) : null;
  if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
  else if (destino) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function atualizarConta() {
  const s = sessao();
  const logado = Boolean(s.token);
  montarTemas();
  $('#link-conta').textContent = logado ? (s.nome.split(' ')[0] || 'Meu perfil') : 'Entrar';
  if (!perfilAberto) fecharPerfil();
  else aplicarVisibilidade();
  if (logado) {
    carregarMinhas();
  } else {
    minhasVisitas = null;
  }
}

$('#link-conta').addEventListener('click', (ev) => {
  if (sessao().token) {
    ev.preventDefault();
    mostrarPerfil();
  } else if (perfilAberto) {
    fecharPerfil('#conta');
  }
});
$('#btn-voltar-perfil').addEventListener('click', () => fecharPerfil('#inicio'));
$('#btn-perfil-comprar').addEventListener('click', () => fecharPerfil('#comprar'));
document.querySelectorAll('nav a[href="#temas"], nav a[href="#comprar"], .logo')
  .forEach((a) => a.addEventListener('click', () => { if (perfilAberto) fecharPerfil(); }));

const ctaCadastrar = $('#cta-cadastrar');
if (ctaCadastrar) ctaCadastrar.addEventListener('click', () => definirModoConta('cadastrar'));
const ctaEntrar = $('#cta-entrar');
if (ctaEntrar) ctaEntrar.addEventListener('click', () => definirModoConta('entrar'));
$('#alternar-conta').addEventListener('click', (ev) => {
  ev.preventDefault();
  definirModoConta(modoConta === 'entrar' ? 'cadastrar' : 'entrar');
});
$('#link-recuperar').addEventListener('click', (ev) => {
  ev.preventDefault();
  definirModoConta('recuperar');
});
function sairDaConta() {
  limparSessao();
  $('#confirmacao').hidden = true;
  definirModoConta('entrar');
  perfilAberto = false;
  atualizarConta();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$('#btn-sair').addEventListener('click', sairDaConta);

$('#form-conta').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const nome = $('#conta-nome').value.trim().replace(/\s+/g, ' ');
  const email = $('#conta-email').value.trim().toLowerCase();
  const senha = $('#conta-senha').value;
  mostrarErroConta('');
  mostrarMsgConta('');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mostrarErroConta('Digite um e-mail válido.');
  if (modoConta === 'cadastrar' && nome.length < 2) return mostrarErroConta('Digite seu nome para continuar.');
  if (modoConta !== 'recuperar' && senha.length < 6)
    return mostrarErroConta('A senha precisa de pelo menos 6 caracteres.');
  const docTipo = $('#conta-doc-tipo').value;
  const docNumero = $('#conta-doc-numero').value;
  if (modoConta === 'cadastrar' && !documentoValido(docTipo, docNumero))
    return mostrarErroConta('Documento inválido. Confira o tipo e o número — ou deixe o número em branco: o documento é opcional e pode ser fictício para teste.');

  const btn = $('#btn-conta');
  const textoOriginal = btn.textContent;
  btn.disabled = true;
  btn.textContent = modoConta === 'cadastrar' ? 'Criando conta — o servidor pode estar acordando, alguns segundos...' : modoConta === 'recuperar' ? 'Enviando — o servidor pode estar acordando, alguns segundos...' : 'Entrando — o servidor pode estar acordando, alguns segundos...';
  const aoEsperar = () => { btn.textContent = 'Acordando o servidor, alguns segundos...'; mostrarMsgConta('⏳ Acordando o servidor, alguns segundos... o plano gratuito dorme quando ninguém está usando.'); };
  try {
    if (modoConta === 'recuperar') {
      const dados = await api('/api/recuperar-senha', { metodo: 'POST', corpo: { email }, aoEsperar });
      mostrarMsgConta(dados.message || 'Se houver cadastro com esse e-mail, enviamos um link de recuperação.');
    } else {
      const caminho = modoConta === 'cadastrar' ? '/api/clientes' : '/api/login';
      const corpo = modoConta === 'cadastrar'
        ? { nome, email, senha,
            ...(docTipo && docNumero.trim() ? { documentoTipo: docTipo, documentoNumero: normalizarDoc(docTipo, docNumero) } : {}) }
        : { email, senha };
      const dados = await api(caminho, { metodo: 'POST', corpo, aoEsperar });
      const acabouDeCadastrar = modoConta === 'cadastrar';
      salvarSessao(dados);
      atualizarConta();
      if (acabouDeCadastrar) {
        const msgPerfil = $('#msg-perfil');
        if (msgPerfil) {
          msgPerfil.textContent = '✅ Conta criada com sucesso! Você já está dentro — escolha um tema em Temas em exposição para votar e testar a compra de demonstração.';
          msgPerfil.hidden = false;
        }
      }
      carregarEnquetes();
      carregarVendidos();
      mostrarPerfil();
    }
  } catch (e) {
    mostrarErroConta(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = textoOriginal;
  }
});

// ---------- redefinir senha (link do e-mail: ?token=&email=) ----------
const parametros = new URLSearchParams(location.search);
const tokenReset = parametros.get('token') || '';
const emailReset = parametros.get('email') || '';
// Token/e-mail ficam só em memória: limpa a barra de endereço já ao abrir,
// para o link de redefinição não ficar no histórico nem ser compartilhado
// por engano. A conclusão usa as variáveis acima, sem reler a URL.
if (tokenReset || emailReset)
  history.replaceState(null, '', location.pathname + location.hash);
if (tokenReset && emailReset) {
  $('#form-conta').hidden = true;
  $('#form-redefinir').hidden = false;
}

$('#form-redefinir').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const senha = $('#nova-senha').value;
  const senha2 = $('#nova-senha2').value;
  const erro = $('#erro-redefinir');
  const falhar = (msg) => { erro.textContent = msg; erro.hidden = false; };
  erro.hidden = true;
  if (senha.length < 6) return falhar('A senha precisa de pelo menos 6 caracteres.');
  if (senha !== senha2) return falhar('As senhas não conferem.');

  const btn = ev.target.querySelector('button[type=submit]');
  btn.disabled = true;
  btn.textContent = 'Salvando...';
  try {
    await api('/api/redefinir-senha', {
      metodo: 'POST',
      corpo: { email: emailReset, token: tokenReset, senha },
      aoEsperar: () => { btn.textContent = 'Acordando o servidor, aguarde...'; },
    });
    history.replaceState(null, '', location.pathname);
    $('#form-redefinir').hidden = true;
    $('#form-conta').hidden = false;
    limparSessao();
    definirModoConta('entrar');
    atualizarConta();
    $('#conta-email').value = emailReset;
    mostrarMsgConta('Senha redefinida! Entre com a nova senha.');
  } catch (e) {
    falhar(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Salvar nova senha';
  }
});

// ---------- ingresso fictício em PDF (gerado no navegador) ----------
// PDF montado aqui mesmo, sem biblioteca e sem enviar dados a terceiros:
// só usa o que a confirmação/Minha visita já mostra na tela.
const TIPO_INGRESSO = { 1: 'Integral', 2: 'Meia-entrada', 3: 'Isenta' };

function dadosIngresso(r, entrada, documento) {
  const temaAtual = temaPorId(r.tema);
  const temaNome = nomeTemaRegistro(r);
  const ingresso = Number(r.ingresso) || 1;
  const codigo = entrada
    ? `Entrada nº ${entrada}`
    : r._id ? `Código ${String(r._id).slice(-8).toUpperCase()}` : 'Código não informado';
  return {
    museu: 'Museu do Futuro',
    tema: temaNome,
    visitante: r.nome || sessao().nome || 'Visitante',
    tipo: TIPO_INGRESSO[ingresso] || String(r.ingresso),
    valor: formatarReais(PRECOS[1]),
    descontoRotulo: DESCONTO_ROTULOS[ingresso] || 'Desconto',
    desconto: DESCONTOS[ingresso] ? `-${formatarReais(DESCONTOS[ingresso])}` : formatarReais(0),
    total: formatarReais(PRECOS[ingresso] || 0),
    pagamento: rotuloPagamento(r),
    dataCompra: formatarData(r) || new Date().toLocaleString('pt-BR'),
    codigo,
    documento: (() => {
      const tipo = (documento && documento.tipo) || r.documentoTipo || '';
      const numero = (documento && documento.numero) || r.documentoNumero || '';
      return tipo && numero ? `${ROTULOS_DOCUMENTO[tipo] || tipo} ${formatarDocumento(tipo, numero)}` : '';
    })(),
    // Próxima sessão só quando o tema da visita é um dos temas atuais.
    sessao: temaAtual && temaAtual.titulo === temaNome ? proximaSessao(temaAtual) : '',
  };
}

// PDF mínimo (1 página, fontes padrão Helvetica/WinAnsi): acentos do
// português cabem em Latin-1; símbolos fora dela viram equivalentes.
function gerarPdfIngresso(d) {
  const limpar = (v) => String(v ?? '')
    .replace(/[—–]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/•/g, '-').replace(/[^\x20-\xFF]/g, '');
  const esc = (v) => limpar(v).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const quebrar = (texto, limite) => {
    const linhas = [];
    let atual = '';
    for (const palavra of limpar(texto).split(/\s+/)) {
      if (atual && (atual + ' ' + palavra).length > limite) { linhas.push(atual); atual = palavra; }
      else atual = atual ? `${atual} ${palavra}` : palavra;
    }
    if (atual) linhas.push(atual);
    return linhas;
  };
  const ops = [];
  const ret = (x, y, w, h, cor) => ops.push(`${cor} ${x} ${y} ${w} ${h} re f`);
  const texto = (x, y, fonte, tamanho, cor, valor) =>
    ops.push(`BT /${fonte} ${tamanho} Tf ${cor} ${x} ${y} Td (${esc(valor)}) Tj ET`);
  // Fundo, cabeçalho e selo de fictício.
  ret(0, 0, 595, 842, '0.94 0.95 1 rg');
  ret(40, 90, 515, 692, '1 1 1 rg');
  ret(40, 662, 515, 120, '0.06 0.07 0.15 rg');
  ret(40, 654, 515, 8, '1 0.72 0.03 rg');
  texto(70, 736, 'F2', 28, '1 1 1 rg', d.museu);
  texto(70, 712, 'F1', 13, '0.85 0.87 1 rg', 'Credencial de integrante - exposição futurista');
  ret(70, 676, 360, 24, '1 0.72 0.03 rg');
  texto(82, 683, 'F2', 12, '0.1 0.08 0 rg', 'PARTICIPANTE - INGRESSO FICTÍCIO');
  let y = 618;
  texto(70, y, 'F1', 11, '0.45 0.47 0.65 rg', 'EVENTO / TEMA SELECIONADO'); y -= 26;
  for (const linha of quebrar(d.tema, 42)) { texto(70, y, 'F2', 19, '0.06 0.07 0.15 rg', linha); y -= 24; }
  y -= 12;
  const campo = (rotulo, valor) => {
    texto(70, y, 'F1', 11, '0.45 0.47 0.65 rg', rotulo.toUpperCase());
    texto(250, y, 'F2', 13, '0.06 0.07 0.15 rg', valor);
    y -= 30;
  };
  campo('Integrante', d.visitante);
  if (d.documento) campo('Documento', d.documento);
  campo('Tipo de ingresso', d.tipo);
  campo('Valor integral', d.valor);
  campo(d.descontoRotulo, d.desconto);
  campo('Total', d.total);
  campo('Forma de pagamento', d.pagamento);
  campo('Data/hora da compra', d.dataCompra);
  campo('Identificador', d.codigo);
  if (d.sessao) campo('Próxima sessão (fictícia)', d.sessao);
  // Código de barras decorativo derivado do identificador.
  y -= 6;
  let x = 70;
  const semente = limpar(d.codigo + d.tema + d.visitante);
  for (let i = 0; i < 64 && x < 520; i++) {
    const largura = 2 + (semente.charCodeAt(i % semente.length) % 4);
    if (i % 2 === 0) ret(x, y - 44, largura, 44, '0.06 0.07 0.15 rg');
    x += largura + 2;
  }
  y -= 70;
  for (const linha of quebrar('Ingresso fictício gerado para demonstração do projeto Museu do Futuro. Não é documento fiscal, não comprova pagamento e não garante entrada em evento real.', 78)) {
    texto(70, y, 'F1', 10.5, '0.4 0.42 0.58 rg', linha); y -= 15;
  }
  texto(70, 112, 'F1', 10, '0.45 0.47 0.65 rg', 'Museu do Futuro - projeto de Felipe Domiciano de Menezes');
  const conteudo = ops.join('\n');
  const objetos = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
      '/Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${conteudo.length} >>\nstream\n${conteudo}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objetos.forEach((corpo, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${corpo}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n` +
    offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('') +
    `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
  return new Blob([bytes], { type: 'application/pdf' });
}

function baixarIngressoPdf(r, entrada, documento) {
  const dados = dadosIngresso(r, entrada, documento);
  const url = URL.createObjectURL(gerarPdfIngresso(dados));
  const a = document.createElement('a');
  a.href = url;
  a.download = `ingresso-museu-do-futuro-${dados.codigo.replace(/[^0-9A-Za-z]+/g, '-').toLowerCase()}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ---------- minhas visitas ----------
async function carregarMinhas() {
  const corpo = $('#lista-minhas');
  corpo.innerHTML = '<tr><td colspan="5">Carregando suas visitas — o servidor pode estar acordando, alguns segundos…</td></tr>';
  try {
    minhasVisitas = await api('/api/minhas-respostas', { autenticado: true });
    corpo.innerHTML = minhasVisitas.length
      ? minhasVisitas.map((r, i) =>
          `<tr><td>${escapar(INGRESSOS[r.ingresso] || r.ingresso)}</td>` +
          `<td>${iconeTemaRegistro(r)}${escapar(nomeTemaRegistro(r))}</td>` +
          `<td>${escapar(rotuloPagamento(r))}</td>` +
          `<td>${escapar(formatarData(r))}</td>` +
          `<td><button type="button" class="botao-pdf" data-visita="${i}">Baixar PDF</button></td></tr>`).join('')
      : '<tr><td colspan="5">Nenhuma visita ainda. Faça sua primeira compra na bilheteria.</td></tr>';
    corpo.querySelectorAll('.botao-pdf').forEach((btn) =>
      btn.addEventListener('click', () => baixarIngressoPdf(minhasVisitas[Number(btn.dataset.visita)])));
    atualizarEstatisticasPerfil();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); return; }
    corpo.innerHTML = '<tr><td colspan="5">Não foi possível carregar agora. Recarregue a página.</td></tr>';
  }
}

// ---------- compra ----------
// Isenta seleciona Dinheiro automaticamente e abate o valor integral;
// meia abate R$ 25,00. O resumo sempre fecha exato no total cobrado.
function atualizarPagamento() {
  const ingresso = document.querySelector('input[name=ingresso]:checked')?.value;
  const isenta = ingresso === '3';
  if (isenta) {
    const dinheiro = document.querySelector('input[name=pagamento][value=dinheiro]');
    if (dinheiro) dinheiro.checked = true;
  }
  document.querySelectorAll('input[name=pagamento]').forEach((r) => {
    r.disabled = isenta && r.value !== 'dinheiro';
  });
  $('#nota-pagamento').textContent = isenta
    ? 'Isenção selecionada: forma de pagamento em Dinheiro e desconto integral aplicado, total R$ 0,00.'
    : 'É só a forma escolhida que fica registrada — nenhum dado de cartão é pedido.';
  const desconto = DESCONTOS[ingresso] || 0;
  $('#resumo-valor').textContent = formatarReais(PRECOS[1]);
  $('#resumo-desconto-rotulo').textContent = DESCONTO_ROTULOS[ingresso] || 'Desconto';
  $('#resumo-desconto').textContent = !ingresso ? '—'
    : desconto ? `−${formatarReais(desconto)}` : formatarReais(0);
  $('#resumo-total').textContent = ingresso ? formatarReais(PRECOS[ingresso] || 0) : '—';
  const pagamento = document.querySelector('input[name=pagamento]:checked')?.value;
  $('#bloco-pix').hidden = isenta || pagamento !== 'pix';
  const faixaPix = $('#faixa-demo-pix');
  if (faixaPix) faixaPix.hidden = $('#bloco-pix').hidden;
}
document.querySelectorAll('input[name=ingresso]').forEach((r) =>
  r.addEventListener('change', atualizarPagamento));
document.querySelectorAll('input[name=pagamento]').forEach((r) =>
  r.addEventListener('change', atualizarPagamento));

$('#form-compra').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const ingresso = document.querySelector('input[name=ingresso]:checked')?.value;
  const tema = temaSelecionadoCompra;
  const opiniao = document.querySelector('input[name=opiniao]:checked')?.value;
  const pagamento = document.querySelector('input[name=pagamento]:checked')?.value;
  const erro = $('#erro');
  const falhar = (msg) => { erro.textContent = msg; erro.hidden = false; };
  erro.hidden = true;
  if (!sessao().token) {
    falhar('Entre na sua conta para finalizar a compra.');
    $('#conta').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (!ingresso) {
    falhar('Escolha o tipo de ingresso para testar — nenhum vem marcado e nenhum pagamento real é cobrado.');
    document.querySelector('input[name=ingresso]')?.focus();
    return;
  }
  if (ingresso !== '3' && !pagamento) {
    falhar('Escolha a forma de pagamento que quer simular — nenhuma vem pré-selecionada e nada é cobrado de verdade.');
    $('#bloco-pagamento').scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelector('input[name=pagamento]:not(:disabled)')?.focus({ preventScroll: true });
    return;
  }
  if (!tema) {
    falhar('Escolha o tema da visita em Temas em exposição, marcando a bolinha do tema.');
    $('#temas').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  // Votação obrigatória: sem voto registrado no tema escolhido não
  // finaliza. Se as enquetes ainda não carregaram, confere de novo na
  // API antes de barrar — quem já votou antes cumpre o requisito.
  if (!votouNoTema(tema) && votandoTema !== tema) {
    if (!enqueteDoTema(tema)) await carregarEnquetes();
  }
  if (!votouNoTema(tema)) {
    const t = temaPorId(tema);
    falhar(votandoTema === tema
      ? 'Seu voto ainda está sendo registrado. Aguarde um instante e finalize de novo.'
      : `Vote para continuar — faz parte da experiência: vote na enquete “Sua voz no evento” de ${t.titulo} em Temas em exposição (o voto é necessário para concluir a compra de demonstração).`);
    const cartao = $(`#cartao-tema-${tema}`);
    (cartao || $('#temas')).scrollIntoView({ behavior: 'smooth', block: 'center' });
    const primeiraOpcao = document.querySelector(`#enquete-${tema} .enquete-opcao:not(:disabled)`);
    if (primeiraOpcao) primeiraOpcao.focus({ preventScroll: true });
    return;
  }
  if (!opiniao) return falhar('Responda o que você acha e conhece sobre o tema.');
  const docTipoCompra = $('#compra-doc-tipo').value;
  const docNumeroCompra = $('#compra-doc-numero').value;
  if (!documentoValido(docTipoCompra, docNumeroCompra))
    return falhar('Documento inválido. Confira o tipo e o número — ou deixe o número em branco: o documento é opcional e pode ser fictício para teste.');

  const btn = $('#btn-comprar');
  btn.disabled = true;
  btn.textContent = 'Finalizando sua compra, aguarde...';
  try {
    const dados = await api('/api/respostas', {
      metodo: 'POST',
      autenticado: true,
      corpo: { ingresso: Number(ingresso), tema: Number(tema), opiniao: Number(opiniao),
               formaPagamento: ingresso === '3' ? 'dinheiro' : pagamento,
               ...(docTipoCompra && docNumeroCompra.trim() ? { documentoTipo: docTipoCompra,
                 documentoNumero: normalizarDoc(docTipoCompra, docNumeroCompra) } : {}) },
      aoEsperar: () => { btn.textContent = 'Acordando o servidor, aguarde...'; },
    });
    const t = temaPorId(tema);
    const conf = $('#confirmacao');
    conf.hidden = false;
    conf.innerHTML = `<h3>🎟️ Compra finalizada, ${escapar(sessao().nome)}!</h3>
      <p>Ingresso <strong>${INGRESSOS[ingresso]}</strong> para <strong>${t.icone} ${escapar(t.titulo)}</strong>.</p>
      <p>Valor integral: <strong>${formatarReais(PRECOS[1])}</strong> · ${escapar(DESCONTO_ROTULOS[ingresso])}: <strong>${DESCONTOS[ingresso] ? `−${formatarReais(DESCONTOS[ingresso])}` : formatarReais(0)}</strong> · Total: <strong>${formatarReais(PRECOS[ingresso] || 0)}</strong>.</p>
      <p>Forma de pagamento: <strong>${escapar(PAGAMENTOS[dados.resposta.formaPagamento] || rotuloPagamento(dados.resposta))}</strong>.</p>
      <p>Entrada nº ${escapar(dados.entrada)} registrada no sistema do projeto. Boa visita ao Museu do Futuro!</p>
      <p class="faixa-demo" role="note">🧪 Nenhum pagamento real foi cobrado — ingresso fictício de demonstração.</p>
      <p><button type="button" class="botao" id="btn-baixar-ingresso">Baixar credencial de integrante (PDF)</button></p>
      <p class="nota">Credencial fictícia de integrante, gerada no seu navegador. Sua visita já aparece no seu perfil, em “Minhas visitas”, onde dá para baixar de novo.</p>`;
    $('#btn-baixar-ingresso').addEventListener('click', () =>
      baixarIngressoPdf(dados.resposta, dados.entrada, dados.documento));
    if (dados.documento) meuDocumento = dados.documento;
    conf.scrollIntoView({ behavior: 'smooth', block: 'center' });
    ev.target.reset();
    preencherDocumento();
    $('#bloco-opiniao').hidden = true;
    temaSelecionadoCompra = null;
    atualizarPagamento();
    atualizarTemasExibidos();
    desenharEnquetes();
    carregarMinhas();
    carregarVendidos();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); }
    falhar(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Finalizar compra';
  }
});

$('#form-documento').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const tipo = $('#perfil-doc-tipo').value;
  const numero = $('#perfil-doc-numero').value;
  const erro = $('#erro-documento');
  const msg = $('#msg-documento');
  erro.hidden = true; msg.hidden = true;
  if (!documentoValido(tipo, numero)) {
    erro.textContent = 'Documento inválido. Confira o tipo e o número — ou deixe em branco: é opcional e pode ser fictício para teste.';
    erro.hidden = false;
    return;
  }
  try {
    const dados = await api('/api/meu-documento', { metodo: 'PATCH', autenticado: true,
      corpo: numero.trim() ? { documentoTipo: tipo, documentoNumero: normalizarDoc(tipo, numero) } : { documentoTipo: null, documentoNumero: null } });
    const c = dados.cliente || {};
    meuDocumento = c.documentoTipo ? { tipo: c.documentoTipo, numero: c.documentoNumero || '',
      mascarado: c.documentoMascarado || mascararDocumento(c.documentoTipo, c.documentoNumero) } : null;
    preencherDocumento();
    msg.textContent = meuDocumento ? 'Documento salvo no seu cadastro.' : 'Documento removido. Ele é opcional: você pode testar sem ele.';
    msg.hidden = false;
  } catch (e) {
    erro.textContent = e.message;
    erro.hidden = false;
  }
});

// Olhinho mostrar/ocultar senha (login, cadastro e redefinição).
document.querySelectorAll('.btn-olho').forEach((btn) =>
  btn.addEventListener('click', () => {
    const campo = document.getElementById(btn.dataset.alvo);
    if (!campo) return;
    const mostrar = campo.type === 'password';
    campo.type = mostrar ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(mostrar));
    btn.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
    btn.textContent = mostrar ? '🙈' : '👁️';
    campo.focus();
  }));

atualizarPagamento();
definirModoConta('entrar');
atualizarConta();
// Aquecer a API ao abrir a tela (cold start do Render) e carregar a
// contagem pública da vitrine; deslogado não vota nem compra.
acordarServidor().catch(() => {});
carregarVendidos();
if (sessao().token) {
  carregarEnquetes();
  carregarMeuDocumento();
}
if (tokenReset && emailReset) $('#conta').scrollIntoView();
else if (location.hash === '#perfil' && sessao().token) mostrarPerfil();
