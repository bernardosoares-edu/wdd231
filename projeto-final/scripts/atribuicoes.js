// Menu mobile
const menuBtn = document.getElementById('menu-btn');
const navLista = document.getElementById('nav-lista');

if (menuBtn && navLista) {
  menuBtn.addEventListener('click', () => {
    navLista.classList.toggle('aberto');
  });
}

// Ano atual
const anoEl = document.getElementById('anoatual');
if (anoEl) {
  anoEl.textContent = new Date().getFullYear();
}

// Última modificação
const modEl = document.getElementById('ultimaModificacao');
if (modEl) {
  modEl.textContent = `Última modificação: ${document.lastModified}`;
}

// Contador de visitas
const contadorEl = document.getElementById('contador');
if (contadorEl) {
  let visitas = Number(localStorage.getItem('visitas')) || 0;
  visitas++;
  localStorage.setItem('visitas', visitas);
  contadorEl.textContent = `Visitas: ${visitas}`;
}