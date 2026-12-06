// scripts/inicio.js
import { getJogadores } from "../data/curiosidades.mjs";

// --- MENU / FOOTER ---
const menuBtn = document.querySelector("#menu-btn");
const navLista = document.querySelector("#nav-lista");

if (menuBtn && navLista) {
    menuBtn.addEventListener("click", () => {
        navLista.classList.toggle("aberto");
        menuBtn.textContent = navLista.classList.contains("aberto") ? "✕ Fechar" : "☰ Menu";
    });
}

document.querySelector("#anoatual").textContent = new Date().getFullYear();
document.querySelector("#ultimaModificacao").textContent = `Última modificação: ${document.lastModified}`;

// --- VISITAS ---
let visitas = Number(localStorage.getItem('visitas')) || 0;

// Só soma +1 se ainda não contou nesta visita / aba aberta
if (!sessionStorage.getItem('jaContou')) {
  visitas++;
  localStorage.setItem('visitas', visitas);
  sessionStorage.setItem('jaContou', 'sim');
}

const visitasEl = document.querySelector("#contador");
if (visitasEl) visitasEl.textContent = `Você já visitou esta página ${visitas} vez(es).`;

// --- CURIOSIDADE / API LOCAL ---
const dadoEl = document.querySelector("#api-dado");
const btnDado = document.querySelector("#btn-dado");

let jogadores = [];

async function carregarCuriosidade() {
    if (jogadores.length === 0) {
        jogadores = await getJogadores();
    }

    if (jogadores.length === 0) {
        if (dadoEl) dadoEl.textContent = "Não foi possível carregar a curiosidade.";
        return;
    }

    // Sorteia um jogador aleatório e mostra a curiosidade dele
    const aleatorio = jogadores[Math.floor(Math.random() * jogadores.length)];
    if (dadoEl) {
        dadoEl.textContent = `${aleatorio.nome} - ${aleatorio.curiosidade}`;
    }
}

if (btnDado) {
    btnDado.addEventListener("click", carregarCuriosidade);
}

carregarCuriosidade();
