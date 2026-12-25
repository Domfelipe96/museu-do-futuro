'use strict';

// Temas atuais (esportes e artes), conjunto A escolhido pelo Felipe em
// 25/12/2026. Os temas originais do PIM (2023) ficam só como histórico:
// visitas antigas, sem snapshot de nome, são exibidas com os nomes da época.
const TEMAS = [
  { id: 1, icone: '⚽', categoria: 'Esporte', titulo: 'Copa do Mundo Feminina 2027 no Brasil',
    descricao: 'O Brasil recebe o maior torneio do futebol feminino: seleções, craques e a torcida empurrando a nossa seleção em casa.',
    opinioes: ['Acompanho o futebol feminino e já estou na torcida pela seleção brasileira.',
               'Assisto aos grandes jogos e quero viver uma Copa no Brasil de perto.',
               'Estou começando a acompanhar agora e quero conhecer melhor as seleções.'] },
  { id: 2, icone: '🏅', categoria: 'Esporte', titulo: 'Olimpíadas Los Angeles 2028',
    descricao: 'A próxima edição dos Jogos Olímpicos: modalidades clássicas, novas provas e os atletas que vão brilhar em Los Angeles.',
    opinioes: ['Acompanho a Olimpíada inteira, do primeiro ao último dia.',
               'Assisto apenas às principais modalidades, pela TV e pela internet.',
               'Não consigo arrumar tempo para assistir e encaixar na minha rotina.'] },
  { id: 3, icone: '🎨', categoria: 'Artes', titulo: 'Arte Urbana e Grafite',
    descricao: 'Grafite, muralismo, stencil e lambe-lambe: a arte que toma os muros da cidade e conta a história de quem vive nela.',
    opinioes: ['Adoro arte urbana e sempre reparo nos grafites e murais da cidade.',
               'Curto quando vejo, mas não acompanho os artistas e eventos.',
               'Não entendo muito sobre o assunto e estou visitando para conhecer.'] },
  { id: 4, icone: '🎬', categoria: 'Artes', titulo: 'Cinema Brasileiro Contemporâneo',
    descricao: 'O cinema brasileiro de hoje: dramas, comédias, suspenses e documentários que estão levando o Brasil para as telas do mundo.',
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

const API = 'https://museu-do-futuro-backend.onrender.com';
const CHAVES = {
  token: 'museu-futuro-token',
  perfil: 'museu-futuro-perfil',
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
const opiniaoRegistro = (r) => {
  const atual = temaPorId(r.tema);
  const fonte = r.temaNome && atual && atual.titulo === r.temaNome
    ? atual.opinioes
    : (TEMAS_ANTIGOS[r.tema] ? TEMAS_ANTIGOS[r.tema].opinioes : []);
  return fonte[r.opiniao - 1] || r.opiniao;
};

// ---------- sessão ----------
const sessao = () => ({
  token: localStorage.getItem(CHAVES.token) || '',
  perfil: localStorage.getItem(CHAVES.perfil) || '',
  nome: localStorage.getItem(CHAVES.nome) || '',
  email: localStorage.getItem(CHAVES.email) || '',
});
function salvarSessao(dados) {
  const cliente = dados.cliente || {};
  localStorage.setItem(CHAVES.token, dados.token || '');
  localStorage.setItem(CHAVES.perfil, dados.perfil || cliente.perfil || 'cliente');
  localStorage.setItem(CHAVES.nome, cliente.nome || '');
  localStorage.setItem(CHAVES.email, cliente.email || '');
}
function limparSessao() {
  Object.values(CHAVES).forEach((k) => localStorage.removeItem(k));
}

// ---------- API (Render gratuito dorme: acorda antes, sem repetir POST) ----------
let servidorAcordadoAte = 0;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function acordarServidor(aoEsperar) {
  if (Date.now() < servidorAcordadoAte) return;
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

// ---------- temas, compra e enquetes ----------
let enquetes = []; // resultado vindo da API, com meuVoto quando logado
let minhasVisitas = null;

function montarTemas() {
  $('#grade-temas').innerHTML = TEMAS.map((t) =>
    `<article class="cartao"><div class="icone">${t.icone}</div>` +
    `<span class="categoria">${escapar(t.categoria)}</span>` +
    `<h3>${escapar(t.titulo)}</h3><p>${escapar(t.descricao)}</p>` +
    `<div class="enquete" id="enquete-${t.id}"><p class="nota">Carregando enquete...</p></div></article>`).join('');
  $('#opcoes-tema').innerHTML = TEMAS.map((t) =>
    `<label class="opcao"><input type="radio" name="tema" value="${t.id}"> ${t.icone} ${escapar(t.titulo)}</label>`).join('');
  document.querySelectorAll('input[name=tema]').forEach((r) =>
    r.addEventListener('change', () => montarOpinioes(temaPorId(r.value))));
}

function montarOpinioes(tema) {
  $('#bloco-opiniao').hidden = false;
  $('#pergunta-opiniao').textContent = `Você escolheu “${tema.titulo}”. O que você acha e conhece sobre o tema?`;
  $('#opcoes-opiniao').innerHTML = tema.opinioes.map((o, i) =>
    `<label class="opcao"><input type="radio" name="opiniao" value="${i + 1}"> ${escapar(o)}</label>`).join('');
}

function desenharEnquete(enquete) {
  const caixa = $(`#enquete-${enquete.tema}`);
  if (!caixa) return;
  const logado = Boolean(sessao().token);
  const jaVotou = Boolean(enquete.meuVoto);
  const opcoes = enquete.opcoes.map((o) => {
    const minha = enquete.meuVoto === o.opcao;
    const resultado = jaVotou
      ? `<span class="enquete-barra"><span style="width:${o.percentual}%"></span></span>` +
        `<span class="enquete-pct">${o.percentual}%</span>`
      : '';
    return `<button type="button" class="enquete-opcao${minha ? ' minha' : ''}" ` +
      `data-tema="${enquete.tema}" data-opcao="${o.opcao}" aria-pressed="${minha}">` +
      `<span class="enquete-texto">${minha ? '✔ ' : ''}${escapar(o.texto)}</span>${resultado}</button>`;
  }).join('');
  const rodape = logado
    ? (jaVotou
        ? `${enquete.totalVotos} voto(s) · toque em outra opção para trocar seu voto`
        : `${enquete.totalVotos} voto(s) · toque numa opção para votar`)
    : `${enquete.totalVotos} voto(s) · <a href="#conta">entre na sua conta</a> para votar`;
  caixa.innerHTML =
    `<h4>🗳️ ${escapar(enquete.pergunta)}</h4>${opcoes}` +
    `<p class="nota enquete-rodape">${rodape}</p><p class="erro" hidden></p>`;
  caixa.querySelectorAll('.enquete-opcao').forEach((btn) =>
    btn.addEventListener('click', () => votar(enquete.tema, Number(btn.dataset.opcao), caixa)));
}

function desenharEnquetes() {
  enquetes.forEach(desenharEnquete);
  desenharStaffEnquetes();
  atualizarEstatisticasPerfil();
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
  if (!sessao().token) {
    $('#conta').scrollIntoView({ behavior: 'smooth' });
    mostrarMsgConta('Entre na sua conta para votar nas enquetes.');
    return;
  }
  const botoes = caixa.querySelectorAll('.enquete-opcao');
  const erro = caixa.querySelector('.erro');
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
    if (e.status === 401) { limparSessao(); atualizarConta(); carregarEnquetes(); }
    botoes.forEach((b) => { b.disabled = false; });
    erro.textContent = e.message;
    erro.hidden = false;
  }
}

function desenharStaffEnquetes() {
  const caixa = $('#staff-enquetes');
  if (!caixa) return;
  caixa.innerHTML = enquetes.map((e) =>
    `<article class="cartao"><h3>${escapar(e.temaNome)}</h3>` +
    `<p>${escapar(e.pergunta)}</p>` +
    e.opcoes.map((o) =>
      `<p class="staff-enquete-opcao">${escapar(o.texto)}: <strong>${o.votos} voto(s) (${o.percentual}%)</strong></p>`).join('') +
    `<p class="nota">Total: ${e.totalVotos} voto(s)</p></article>`).join('');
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
  if (!minhasVisitas) return;
  $('#stat-visitas').textContent = minhasVisitas.length;
  $('#stat-temas').textContent =
    new Set(minhasVisitas.map((r) => nomeTemaRegistro(r))).size;
  $('#stat-enquetes').textContent = enquetes.filter((e) => e.meuVoto).length;
  const total = minhasVisitas.reduce((soma, r) => soma + (PRECOS[r.ingresso] || 0), 0);
  $('#stat-investido').textContent =
    total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function mostrarPerfil() {
  const s = sessao();
  if (!s.token) return;
  perfilAberto = true;
  document.querySelectorAll('main > section').forEach((secao) => {
    secao.hidden = secao.id !== 'perfil';
  });
  $('#perfil-avatar').textContent = iniciais(s.nome);
  $('#perfil-nome').textContent = s.nome || 'Meu perfil';
  $('#perfil-email').textContent = s.email;
  $('#perfil-selo').textContent = s.perfil === 'gestor' ? '⭐ Staff / Gestor' : 'Cliente';
  atualizarEstatisticasPerfil();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fecharPerfil(destino) {
  perfilAberto = false;
  const s = sessao();
  const gestor = Boolean(s.token) && s.perfil === 'gestor';
  document.querySelectorAll('main > section').forEach((secao) => {
    if (secao.id === 'perfil') secao.hidden = true;
    else if (secao.id === 'staff') secao.hidden = !gestor;
    else if (secao.id === 'conta') secao.hidden = Boolean(s.token);
    else secao.hidden = false;
  });
  if (destino) $(destino).scrollIntoView({ behavior: 'smooth' });
}

function atualizarConta() {
  const s = sessao();
  const logado = Boolean(s.token);
  const gestor = logado && s.perfil === 'gestor';
  $('#link-conta').textContent = logado ? (s.nome.split(' ')[0] || 'Meu perfil') : 'Entrar';
  $('#link-staff').hidden = !gestor;
  const aviso = $('#aviso-login-compra');
  if (aviso) aviso.hidden = logado;
  if (!perfilAberto) fecharPerfil();
  if (logado) {
    carregarMinhas();
    if (gestor) carregarStaff();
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
document.querySelectorAll('nav a[href="#temas"], nav a[href="#comprar"], nav a[href="#staff"], .logo')
  .forEach((a) => a.addEventListener('click', () => { if (perfilAberto) fecharPerfil(); }));

$('#alternar-conta').addEventListener('click', (ev) => {
  ev.preventDefault();
  definirModoConta(modoConta === 'entrar' ? 'cadastrar' : 'entrar');
});
$('#link-recuperar').addEventListener('click', (ev) => {
  ev.preventDefault();
  definirModoConta('recuperar');
});
$('#btn-sair').addEventListener('click', () => {
  limparSessao();
  $('#confirmacao').hidden = true;
  definirModoConta('entrar');
  perfilAberto = false;
  atualizarConta();
  carregarEnquetes();
  $('#conta').scrollIntoView({ behavior: 'smooth' });
});

$('#form-conta').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const nome = $('#conta-nome').value.trim().replace(/\s+/g, ' ');
  const email = $('#conta-email').value.trim().toLowerCase();
  const senha = $('#conta-senha').value;
  mostrarErroConta('');
  mostrarMsgConta('');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mostrarErroConta('Digite um e-mail válido.');
  if (modoConta === 'cadastrar' && nome.length < 3) return mostrarErroConta('Digite seu nome para continuar.');
  if (modoConta !== 'recuperar' && senha.length < 6)
    return mostrarErroConta('A senha precisa de pelo menos 6 caracteres.');

  const btn = $('#btn-conta');
  const textoOriginal = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Aguarde...';
  const aoEsperar = () => { btn.textContent = 'Acordando o servidor, aguarde...'; };
  try {
    if (modoConta === 'recuperar') {
      const dados = await api('/api/recuperar-senha', { metodo: 'POST', corpo: { email }, aoEsperar });
      mostrarMsgConta(dados.message || 'Se houver cadastro com esse e-mail, enviamos um link de recuperação.');
    } else {
      const caminho = modoConta === 'cadastrar' ? '/api/clientes' : '/api/login';
      const corpo = modoConta === 'cadastrar' ? { nome, email, senha } : { email, senha };
      const dados = await api(caminho, { metodo: 'POST', corpo, aoEsperar });
      salvarSessao(dados);
      atualizarConta();
      carregarEnquetes();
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

// ---------- minhas visitas e staff ----------
async function carregarMinhas() {
  const corpo = $('#lista-minhas');
  corpo.innerHTML = '<tr><td colspan="3">Carregando suas visitas...</td></tr>';
  try {
    minhasVisitas = await api('/api/minhas-respostas', { autenticado: true });
    corpo.innerHTML = minhasVisitas.length
      ? minhasVisitas.map((r) =>
          `<tr><td>${escapar(INGRESSOS[r.ingresso] || r.ingresso)}</td>` +
          `<td>${iconeTemaRegistro(r)}${escapar(nomeTemaRegistro(r))}</td>` +
          `<td>${escapar(formatarData(r))}</td></tr>`).join('')
      : '<tr><td colspan="3">Nenhuma visita ainda. Faça sua primeira compra na bilheteria.</td></tr>';
    atualizarEstatisticasPerfil();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); return; }
    corpo.innerHTML = '<tr><td colspan="3">Não foi possível carregar agora. Recarregue a página.</td></tr>';
  }
}

async function carregarStaff() {
  try {
    const lista = await api('/api/respostas', { autenticado: true });
    $('#sem-respostas').hidden = lista.length > 0;
    $('#lista-respostas').innerHTML = lista.map((r) =>
      `<tr><td>${escapar(r.nome)}</td><td>${escapar(INGRESSOS[r.ingresso] || r.ingresso)}</td>` +
      `<td>${iconeTemaRegistro(r)}${escapar(nomeTemaRegistro(r))}</td>` +
      `<td>${escapar(opiniaoRegistro(r))}</td>` +
      `<td>${escapar(formatarData(r))}</td></tr>`).join('');
    const antigas = lista.filter((r) => !r.temaNome).length;
    $('#estatisticas').innerHTML = TEMAS.map((t) => {
      const total = lista.filter((r) => r.temaNome === t.titulo).length;
      return `<article class="cartao"><div class="icone">${t.icone}</div><h3>${total} visita(s)</h3><p>${escapar(t.titulo)}</p></article>`;
    }).join('') + (antigas
      ? `<article class="cartao"><div class="icone">🏛️</div><h3>${antigas} visita(s)</h3><p>Temas originais do PIM (2023)</p></article>`
      : '');
    desenharStaffEnquetes();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); return; }
    $('#sem-respostas').hidden = false;
    $('#sem-respostas').textContent = 'Não foi possível carregar as respostas agora. Recarregue a página.';
  }
}

// ---------- compra ----------
$('#form-compra').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const ingresso = document.querySelector('input[name=ingresso]:checked')?.value;
  const tema = document.querySelector('input[name=tema]:checked')?.value;
  const opiniao = document.querySelector('input[name=opiniao]:checked')?.value;
  const erro = $('#erro');
  const falhar = (msg) => { erro.textContent = msg; erro.hidden = false; };
  erro.hidden = true;
  if (!sessao().token) {
    falhar('Entre na sua conta para finalizar a compra.');
    $('#conta').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (!tema) return falhar('Escolha o tema da visita.');
  if (!opiniao) return falhar('Responda o que você acha e conhece sobre o tema.');

  const btn = $('#btn-comprar');
  btn.disabled = true;
  btn.textContent = 'Finalizando sua compra, aguarde...';
  try {
    const dados = await api('/api/respostas', {
      metodo: 'POST',
      autenticado: true,
      corpo: { ingresso: Number(ingresso), tema: Number(tema), opiniao: Number(opiniao) },
      aoEsperar: () => { btn.textContent = 'Acordando o servidor, aguarde...'; },
    });
    const t = temaPorId(tema);
    const conf = $('#confirmacao');
    conf.hidden = false;
    conf.innerHTML = `<h3>🎟️ Compra finalizada, ${escapar(sessao().nome)}!</h3>
      <p>Ingresso <strong>${INGRESSOS[ingresso]}</strong> para <strong>${t.icone} ${escapar(t.titulo)}</strong>.</p>
      <p>Entrada nº ${escapar(dados.entrada)} registrada no banco. Boa visita ao Museu do Futuro!</p>
      <p class="nota">Sua visita já aparece no seu perfil, em “Minhas visitas”.</p>`;
    conf.scrollIntoView({ behavior: 'smooth', block: 'center' });
    ev.target.reset();
    $('#bloco-opiniao').hidden = true;
    carregarMinhas();
    if (sessao().perfil === 'gestor') carregarStaff();
  } catch (e) {
    if (e.status === 401) { limparSessao(); perfilAberto = false; atualizarConta(); }
    falhar(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Finalizar compra';
  }
});

montarTemas();
definirModoConta('entrar');
atualizarConta();
carregarEnquetes();
if (tokenReset && emailReset) $('#conta').scrollIntoView();
else if (location.hash === '#perfil' && sessao().token) mostrarPerfil();
