// scripts/resultado.js
// Mostra os dados enviados pelo formulário de legado.html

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

// --- PEGA OS DADOS DA URL ---
// Ex: resultado.html?nome=Bernardo&resposta=1923&time=Vasco
const params = new URLSearchParams(window.location.search);
const nome = params.get("nome") || "Visitante";
const resposta = params.get("resposta") || "-";
const time = params.get("time") || "-";

const acertou = resposta.trim() === "1923";

// --- EXIBE COM TEMPLATE LITERALS ---
const dadosEl = document.querySelector("#dados-formulario");
if (dadosEl) {
  dadosEl.innerHTML = `
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Sua resposta:</strong> ${resposta}</p>
    <p><strong>Seu time do coração:</strong> ${time}</p>
    <p><strong>Resultado:</strong> ${acertou ? "✅ Acertou! 1923 é o ano certo!" : "❌ Errou! O ano certo é 1923."}</p>
  `;
}

// --- SALVA NO LOCALSTORAGE ---
localStorage.setItem("cn-quiz-nome", nome);
localStorage.setItem("cn-quiz-acertos", acertou ? "1" : "0");