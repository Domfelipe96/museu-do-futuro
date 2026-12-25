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
const CHAVE = 'museu-futuro-respostas';

const $ = (s) => document.querySelector(s);
const respostas = () => JSON.parse(localStorage.getItem(CHAVE) || '[]');
const salvar = (lista) => localStorage.setItem(CHAVE, JSON.stringify(lista));
const temaPorId = (id) => TEMAS.find((t) => t.id === Number(id));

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

function montarStaff() {
  const lista = respostas();
  $('#sem-respostas').hidden = lista.length > 0;
  $('#lista-respostas').innerHTML = lista.slice().reverse().map((r) => {
    const tema = temaPorId(r.tema);
    return `<tr><td>${r.nome}</td><td>${INGRESSOS[r.ingresso]}</td><td>${tema ? tema.titulo : r.tema}</td>` +
           `<td>${tema ? tema.opinioes[r.opiniao - 1] : r.opiniao}</td><td>${r.data}</td></tr>`;
  }).join('');
  $('#estatisticas').innerHTML = TEMAS.map((t) => {
    const total = lista.filter((r) => Number(r.tema) === t.id).length;
    return `<article class="cartao"><div class="icone">${t.icone}</div><h3>${total} visita(s)</h3><p>${t.titulo}</p></article>`;
  }).join('');
}

$('#form-compra').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const nome = $('#nome').value.trim().replace(/\s+/g, ' ');
  const ingresso = document.querySelector('input[name=ingresso]:checked')?.value;
  const tema = document.querySelector('input[name=tema]:checked')?.value;
  const opiniao = document.querySelector('input[name=opiniao]:checked')?.value;
  const erro = $('#erro');
  const falhar = (msg) => { erro.textContent = msg; erro.hidden = false; };
  erro.hidden = true;
  if (nome.length < 3) return falhar('Digite seu nome para continuar.');
  if (!tema) return falhar('Escolha o tema da visita.');
  if (!opiniao) return falhar('Responda o que você acha e conhece sobre o tema.');

  const btn = $('#btn-comprar');
  btn.disabled = true;
  btn.textContent = 'Finalizando sua compra, aguarde...';
  setTimeout(() => {
    const lista = respostas();
    const registro = { nome, ingresso: Number(ingresso), tema: Number(tema), opiniao: Number(opiniao),
                       data: new Date().toLocaleString('pt-BR') };
    lista.push(registro);
    salvar(lista);
    montarStaff();
    const t = temaPorId(tema);
    const conf = $('#confirmacao');
    conf.hidden = false;
    conf.innerHTML = `<h3>🎟️ Compra finalizada, ${nome}!</h3>
      <p>Ingresso <strong>${INGRESSOS[ingresso]}</strong> para <strong>${t.icone} ${t.titulo}</strong>.</p>
      <p>Entrada nº ${lista.length} registrada. Boa visita ao Museu do Futuro!</p>`;
    conf.scrollIntoView({ behavior: 'smooth', block: 'center' });
    btn.disabled = false;
    btn.textContent = 'Finalizar compra';
    ev.target.reset();
    $('#bloco-opiniao').hidden = true;
  }, 900);
});

montarTemas();
montarStaff();
