let atletas = JSON.parse(localStorage.getItem('atletas') || '[]');
let presencas = JSON.parse(localStorage.getItem('presencas') || '[]');
let mensalidades = JSON.parse(localStorage.getItem('mensalidades') || '[]');

function saveData() {
  localStorage.setItem('atletas', JSON.stringify(atletas));
  localStorage.setItem('presencas', JSON.stringify(presencas));
  localStorage.setItem('mensalidades', JSON.stringify(mensalidades));
}

function showTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.style.display = 'none');
  document.getElementById(tab).style.display = 'block';
  if(tab === 'atletas') renderAtletas();
  if(tab === 'presencas') renderPresencas();
  if(tab === 'mensalidades') renderMensalidades();
  if(tab === 'relatorios') renderRelatorio();
}

function addAtleta(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const graduacao = document.getElementById('graduacao').value;
  const contato = document.getElementById('contato').value;
  atletas.push({ nome, graduacao, contato });
  saveData();
  renderAtletas();
  e.target.reset();
}

function renderAtletas() {
  const ul = document.getElementById('listaAtletas');
  ul.innerHTML = '';
  atletas.forEach((a,i) => {
    ul.innerHTML += `<li>${a.nome} (${a.graduacao}) - ${a.contato}</li>`;
  });
}

function marcarPresenca() {
  const data = document.getElementById('dataPresenca').value;
  atletas.forEach(a => {
    presencas.push({ data, atleta: a.nome });
  });
  saveData();
  renderPresencas();
}

function renderPresencas() {
  const ul = document.getElementById('listaPresencas');
  ul.innerHTML = '';
  presencas.forEach(p => {
    ul.innerHTML += `<li>${p.data} - ${p.atleta}</li>`;
  });
}

function gerarMensalidades() {
  const mes = new Date().toISOString().slice(0,7);
  atletas.forEach(a => {
    mensalidades.push({ atleta: a.nome, mes, status: 'Em atraso' });
  });
  saveData();
  renderMensalidades();
}

function renderMensalidades() {
  const ul = document.getElementById('listaMensalidades');
  ul.innerHTML = '';
  mensalidades.forEach((m,i) => {
    ul.innerHTML += `<li>${m.mes} - ${m.atleta} - ${m.status} 
      <button onclick="mensalidades[${i}].status='Pago';saveData();renderMensalidades()">Pagar</button>
    </li>`;
  });
}

function renderRelatorio() {
  const totalAtletas = atletas.length;
  const totalPresencas = presencas.length;
  const pagos = mensalidades.filter(m => m.status==='Pago').length;
  const atrasos = mensalidades.filter(m => m.status==='Em atraso').length;
  document.getElementById('relatorio').innerText =
    'Atletas: '+totalAtletas+'\nPresenças: '+totalPresencas+
    '\nMensalidades Pagas: '+pagos+'\nEm atraso: '+atrasos;
}