// scripts/origem.js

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

// --- LINHA DO TEMPO INTERATIVA ---
const textos = {
    "1898": "1898 - O Vasco é fundado por imigrantes portugueses no Rio de Janeiro, como um clube de remo.",
    "1923": "1923 - O Vasco monta o time dos Camisas Negras, com jogadores negros, mulatos e operários, e conquista o Campeonato Carioca.",
    "1924": "1924 - A elite do futebol tenta excluir o Vasco por causa dos seus jogadores negros. O Vasco se recusa a excluí-los.",
    "1927": "1927 - O Vasco inaugura São Januário, seu próprio estádio, construído com a ajuda da torcida, sem depender da elite."
};

const textoEl = document.querySelector("#texto-linha-tempo");
const botoes = document.querySelectorAll(".ano-btn");

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const ano = botao.dataset.ano;
        if (textoEl) textoEl.textContent = textos[ano];

        // Marca o botão clicado como ativo
        botoes.forEach((b) => b.classList.remove("ativo"));
        botao.classList.add("ativo");

        // Salva o último ano clicado
        localStorage.setItem("cn-ano-linha-tempo", ano);
    });
});

// Restaura o último ano clicado quando voltar na página
const anoSalvo = localStorage.getItem("cn-ano-linha-tempo");
if (anoSalvo && textos[anoSalvo] && textoEl) {
    textoEl.textContent = textos[anoSalvo];
}