'use strict';

// Mesmos temas e perguntas do sistema original em C (SistemaMuseuFuturo.c, 2023).
const TEMAS = [
  { id: 1, icone: '🎨', titulo: '100 anos da Semana de Arte Moderna',
    descricao: 'A semana que mudou a arte brasileira, um século depois.',
    opinioes: ['Gosto bastante de cultura e sempre procuro me manter informado sobre os eventos.',
               'Não acompanho muitos eventos de arte, mas visito sempre que possível.',
               'Não entendo muito sobre o assunto; me indicaram e estou visitando pela primeira vez.'] },
  { id: 2, icone: '✈️', titulo: '150 anos de Santos Dumont',
    descricao: 'A história da aviação e do brasileiro que fez o avião voar.',
    opinioes: ['Gosto bastante da história da aviação e acompanho todos os eventos e exposições.',
               'Gosto dos meios de transporte em geral e acompanho todos os eventos do tipo.',
               'Sou de uma época mais recente, mas por influência de parentes fui pegando gosto pela história de Santos Dumont.'] },
  { id: 3, icone: '🏅', titulo: 'Jogos Olímpicos de Paris 2024',
    descricao: 'O espírito olímpico e os bastidores da maior festa do esporte.',
    opinioes: ['Gosto bastante de praticar esportes e acompanho a Olimpíada inteira.',
               'Acompanho apenas os principais esportes, pela TV e pela internet.',
               'Não consigo arrumar tempo para assistir e encaixar na minha rotina.'] },
  { id: 4, icone: '🔬', titulo: '20ª Semana Nacional de Ciência e Tecnologia',
    descricao: 'Ciência e tecnologia para todo mundo, sem complicação.',
    opinioes: ['Gosto bastante do universo de tecnologia em geral.',
               'Não sou da área, mas por hobby acompanho sempre que possível.',
               'Não entendo muito sobre o assunto e estou começando a acompanhar para aprender aos poucos.'] },
];
const INGRESSOS = { 1: 'Integral — R$ 49,90', 2: 'Meia-entrada — R$ 24,90', 3: 'Isenta — R$ 0,00' };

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

// ---------- temas e opinião ----------
function montarTemas() {
  $('#grade-temas').innerHTML = TEMAS.map((t) =>
    `<article class="cartao"><div class="icone">${t.icone}</div><h3>${t.titulo}</h3><p>${t.descricao}</p></article>`).join('');
  $('#opcoes-tema').innerHTML = TEMAS.map((t) =>
    `<label class="opcao"><input type="radio" name="tema" value="${t.id}"> ${t.icone} ${t.titulo}</label>`).join('');
  document.querySelectorAll('input[name=tema]').forEach((r) =>
    r.addEventListener('change', () => montarOpinioes(temaPorId(r.value))));
}

function montarOpinioes(tema) {
  $('#bloco-opiniao').hidden = false;
  $('#pergunta-opiniao').textContent = `Você escolheu “${tema.titulo}”. O que você acha e conhece sobre o tema?`;
  $('#opcoes-opiniao').innerHTML = tema.opinioes.map((o, i) =>
    `<label class="opcao"><input type="radio" name="opiniao" value="${i + 1}"> ${o}</label>`).join('');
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

function atualizarConta() {
  const s = sessao();
  const logado = Boolean(s.token);
  const gestor = logado && s.perfil === 'gestor';
  $('#form-conta').hidden = logado;
  $('#conta-logada').hidden = !logado;
  $('#link-conta').textContent = logado ? (s.nome.split(' ')[0] || 'Minha conta') : 'Entrar';
  $('#link-staff').hidden = !gestor;
  $('#staff').hidden = !gestor;
  $('#minhas').hidden = !logado;
  const aviso = $('#aviso-login-compra');
  if (aviso) aviso.hidden = logado;
  if (logado) {
    $('#conta-resumo').textContent =
      `Olá, ${s.nome}! Você está conectado como ${s.email}${gestor ? ' (staff)' : ''}.`;
    carregarMinhas();
    if (gestor) carregarStaff();
  }
}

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
  atualizarConta();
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
      $('#comprar').scrollIntoView({ behavior: 'smooth' });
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
  $('#conta').scrollIntoView();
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
    const lista = await api('/api/minhas-respostas', { autenticado: true });
    corpo.innerHTML = lista.length
      ? lista.map((r) => {
          const tema = temaPorId(r.tema);
          return `<tr><td>${escapar(INGRESSOS[r.ingresso] || r.ingresso)}</td>` +
                 `<td>${tema ? `${tema.icone} ${escapar(tema.titulo)}` : escapar(r.tema)}</td>` +
                 `<td>${escapar(formatarData(r))}</td></tr>`;
        }).join('')
      : '<tr><td colspan="3">Nenhuma visita ainda. Faça sua primeira compra acima.</td></tr>';
  } catch (e) {
    if (e.status === 401) { limparSessao(); atualizarConta(); return; }
    corpo.innerHTML = '<tr><td colspan="3">Não foi possível carregar agora. Recarregue a página.</td></tr>';
  }
}

async function carregarStaff() {
  try {
    const lista = await api('/api/respostas', { autenticado: true });
    $('#sem-respostas').hidden = lista.length > 0;
    $('#lista-respostas').innerHTML = lista.map((r) => {
      const tema = temaPorId(r.tema);
      return `<tr><td>${escapar(r.nome)}</td><td>${escapar(INGRESSOS[r.ingresso] || r.ingresso)}</td>` +
             `<td>${tema ? escapar(tema.titulo) : escapar(r.tema)}</td>` +
             `<td>${tema ? escapar(tema.opinioes[r.opiniao - 1] || r.opiniao) : escapar(r.opiniao)}</td>` +
             `<td>${escapar(formatarData(r))}</td></tr>`;
    }).join('');
    $('#estatisticas').innerHTML = TEMAS.map((t) => {
      const total = lista.filter((r) => Number(r.tema) === t.id).length;
      return `<article class="cartao"><div class="icone">${t.icone}</div><h3>${total} visita(s)</h3><p>${t.titulo}</p></article>`;
    }).join('');
  } catch (e) {
    if (e.status === 401) { limparSessao(); atualizarConta(); return; }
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
      <p>Ingresso <strong>${INGRESSOS[ingresso]}</strong> para <strong>${t.icone} ${t.titulo}</strong>.</p>
      <p>Entrada nº ${escapar(dados.entrada)} registrada no banco. Boa visita ao Museu do Futuro!</p>`;
    conf.scrollIntoView({ behavior: 'smooth', block: 'center' });
    ev.target.reset();
    $('#bloco-opiniao').hidden = true;
    carregarMinhas();
    if (sessao().perfil === 'gestor') carregarStaff();
  } catch (e) {
    if (e.status === 401) { limparSessao(); atualizarConta(); }
    falhar(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Finalizar compra';
  }
});

montarTemas();
definirModoConta('entrar');
atualizarConta();
