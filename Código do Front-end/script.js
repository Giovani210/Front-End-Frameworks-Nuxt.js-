// script.js - Lista de Tarefas 4.7 - Só JavaScript
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroStatus = 'todas';
let filtroCategoria = 'todas';

const exemplos = [
  { texto: 'Estudar Nuxt.js', categoria: 'Estudo', prioridade: 'Alta' },
  { texto: 'Fazer trabalho de escola', categoria: 'Estudo', prioridade: 'Alta' },
  { texto: 'Estudar HTML, CSS e JavaScript', categoria: 'Estudo', prioridade: 'Média' },
  { texto: 'Revisar anotações', categoria: 'Estudo', prioridade: 'Média' },
  { texto: 'Enviar relatório', categoria: 'Trabalho', prioridade: 'Alta' },
  { texto: 'Responder e-mails', categoria: 'Trabalho', prioridade: 'Baixa' },
  { texto: 'Organizar mesa', categoria: 'Pessoal', prioridade: 'Baixa' },
  { texto: 'Limpar quarto', categoria: 'Pessoal', prioridade: 'Média' },
  { texto: 'Ir na academia', categoria: 'Saúde', prioridade: 'Média' },
  { texto: 'Beber 2L de água', categoria: 'Saúde', prioridade: 'Baixa' },
  { texto: 'Assistir filme', categoria: 'Lazer', prioridade: 'Baixa' },
  { texto: 'Jogar videogame', categoria: 'Lazer', prioridade: 'Baixa' },
];

if (tarefas.length === 0) {
  tarefas = exemplos.map((e, i) => ({ id: 1000 + i, ...e, descricao: '', data: '', hora: '', comLembrete: false, feita: false, lembreteEnviado: false }));
  salvar();
}

function salvar() { localStorage.setItem('tarefas', JSON.stringify(tarefas)); }
function formatarData(d) { if (!d) return ''; return d.split('-').reverse().join('/'); }

function mostrarTarefas() {
  const lista = document.getElementById('lista');
  const busca = document.getElementById('busca').value.toLowerCase();
  lista.innerHTML = '';

  let filtradas = tarefas.filter(t => {
    if (filtroStatus === 'pendentes' && t.feita) return false;
    if (filtroStatus === 'concluidas' && !t.feita) return false;
    if (filtroStatus === 'alta' && t.prioridade !== 'Alta') return false;
    if (filtroStatus === 'media' && t.prioridade !== 'Média') return false;
    if (filtroStatus === 'baixa' && t.prioridade !== 'Baixa') return false;
    if (filtroCategoria !== 'todas' && t.categoria !== filtroCategoria) return false;
    if (busca && !t.texto.toLowerCase().includes(busca)) return false;
    return true;
  });

  document.getElementById('semTarefas').style.display = filtradas.length === 0 ? 'block' : 'none';

  filtradas.forEach(t => {
    const li = document.createElement('li');
    li.className = (t.feita ? 'feita ' : '') + 'p-' + t.prioridade;
    li.innerHTML = `
      <input type="checkbox" ${t.feita ? 'checked' : ''} onclick="alternarFeita(${t.id})" title="${t.feita ? 'Desmarcar' : 'Marcar como concluída'}">
      <div class="info">
        <span class="texto">${t.texto}</span>
        <small>${t.categoria} • ${t.prioridade} Prioridade</small>
        ${t.data ? `<small>📅 ${formatarData(t.data)} ${t.hora ? '⏰ ' + t.hora : ''}</small>` : ''}
        ${t.comLembrete ? `<small>🔔 Lembrete ativado</small>` : ''}
        ${t.descricao ? `<small>${t.descricao}</small>` : ''}
        <small class="${t.feita ? 'status-feita' : 'status-pendente'}">${t.feita ? '✅ Concluída - clique no quadrado para desmarcar' : '⏳ Pendente - clique no quadrado para concluir'}</small>
      </div>
      <button class="lixeira" onclick="removerTarefa(${t.id})" title="Jogar fora">🗑️</button>
    `;
    lista.appendChild(li);
  });

  const total = tarefas.length;
  const feitas = tarefas.filter(t => t.feita).length;
  document.getElementById('resumo').textContent = `${total} tarefas • ${feitas} concluídas • ${total - feitas} pendentes`;
  document.getElementById('progresso').style.width = total ? (feitas / total * 100) + '%' : '0%';
}

// ADICIONAR TAREFA
function adicionarTarefa() {
  const input = document.getElementById('novaTarefa');
  if (!input.value.trim()) return alert('Digite uma tarefa!');
  const nova = {
    id: Date.now(),
    texto: input.value.trim(),
    descricao: document.getElementById('descricao').value,
    categoria: document.getElementById('categoria').value,
    prioridade: document.getElementById('prioridade').value,
    data: document.getElementById('data').value,
    hora: document.getElementById('hora').value,
    comLembrete: document.getElementById('comLembrete').checked,
    feita: false,
    lembreteEnviado: false
  };
  tarefas.unshift(nova);
  if (nova.comLembrete && nova.data) alert('🔔 Lembrete ativado! Vou te avisar em ' + formatarData(nova.data) + ' às ' + (nova.hora || '09:00'));
  input.value = '';
  document.getElementById('descricao').value = '';
  document.getElementById('data').value = '';
  document.getElementById('hora').value = '';
  document.getElementById('comLembrete').checked = false;
  salvar(); mostrarTarefas();
}

// MARCAR / DESMARCAR UMA TAREFA
function alternarFeita(id) {
  tarefas.forEach(t => { if (t.id === id) t.feita = !t.feita; });
  salvar(); mostrarTarefas();
}

// MARCAR TODAS
function marcarTodas() {
  if (confirm('Marcar todas as tarefas como concluídas? ✔️')) {
    tarefas.forEach(t => t.feita = true);
    salvar(); mostrarTarefas();
  }
}

// DESMARCAR TODAS
function desmarcarTodas() {
  if (confirm('Desmarcar todas as tarefas? ↩️')) {
    tarefas.forEach(t => t.feita = false);
    salvar(); mostrarTarefas();
  }
}

// FILTROS
function mudarFiltroStatus(f, btn) {
  filtroStatus = f;
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');
  mostrarTarefas();
}
function mudarFiltroCategoria(f, btn) {
  filtroCategoria = f;
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');
  mostrarTarefas();
}

// LIXEIRA
function removerTarefa(id) {
  if (confirm('Jogar essa tarefa fora? 🗑️')) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvar(); mostrarTarefas();
  }
}
function limparConcluidas() { tarefas = tarefas.filter(t => !t.feita); salvar(); mostrarTarefas(); }
function limparTudo() { if (confirm('Apagar tudo?')) { tarefas = []; localStorage.removeItem('tarefas'); mostrarTarefas(); } }

// LEMBRETE
function pedirPermissaoLembrete() {
  if (!('Notification' in window)) return alert('Seu navegador não suporta notificações, mas vou te avisar com pop-up!');
  Notification.requestPermission().then(p => {
    if (p === 'granted') {
      document.getElementById('lembreteAtivo').style.display = 'block';
      alert('🔔 Lembretes ativados!');
      new Notification('🔔 Lembretes ativados!', { body: 'Vou te avisar quando chegar a hora da sua tarefa!' });
    } else {
      alert('Ative as notificações no navegador para receber lembretes!');
    }
  });
}
function verificarLembretes() {
  const agora = new Date();
  tarefas.forEach(t => {
    if (!t.comLembrete || t.feita || t.lembreteEnviado || !t.data) return;
    const dataHora = new Date(t.data + 'T' + (t.hora || '09:00'));
    if (agora >= dataHora) {
      t.lembreteEnviado = true;
      const msg = `⏰ Hora de fazer: ${t.texto} (${t.categoria} - ${t.prioridade})`;
      if (Notification && Notification.permission === 'granted') {
        new Notification('🔔 Lembrete de Tarefa!', { body: msg });
      } else {
        alert(msg);
      }
      salvar();
    }
  });
}

// INÍCIO
document.getElementById('novaTarefa').addEventListener('keypress', e => { if (e.key === 'Enter') adicionarTarefa(); });
if (Notification && Notification.permission === 'granted') document.getElementById('lembreteAtivo').style.display = 'block';
setInterval(verificarLembretes, 30000);
mostrarTarefas();