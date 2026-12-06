// scripts/camisas.js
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

// --- ELEMENTOS ---
const listaEl = document.querySelector("#lista-jogadores");
const contadorEl = document.querySelector("#contador-jogadores");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const modal = document.querySelector("#modal-jogador");
const modalConteudo = document.querySelector("#modal-conteudo");
const btnFecharModal = document.querySelector("#fechar-modal");

let todosJogadores = [];

// --- CARREGA ---
async function carregar() {
    todosJogadores = await getJogadores();

    // Restaura filtro salvo
    const filtroSalvo = localStorage.getItem("cn-filtro") || "todos";
    exibirJogadores(filtroSalvo);

    // Marca o botão do filtro salvo como ativo
    botoesFiltro.forEach((b) => {
        b.classList.toggle("ativo", b.dataset.filtro === filtroSalvo);
    });
}

// --- MAPEIA POSIÇÃO DO JSON -> CATEGORIA DO FILTRO ---
function categoriaDe(jogador) {
    if (jogador.posicao === "Atacante") return "atacante";
    if (jogador.posicao === "Meio-campo") return "meio";
    // Goleiro e Zagueiro caem em Defesa
    return "defesa";
}

// --- EXIBE COM MAP + TEMPLATE LITERALS ---
function exibirJogadores(filtro = "todos") {
    const filtrados = filtro === "todos"
        ? todosJogadores
        : todosJogadores.filter((j) => categoriaDe(j) === filtro);

    localStorage.setItem("cn-filtro", filtro);

    if (contadorEl) {
        contadorEl.textContent = `Exibindo ${filtrados.length} de ${todosJogadores.length} jogadores`;
    }

    if (!listaEl) return;

    listaEl.innerHTML = filtrados.map((jogador) => `
    <article class="card">
      <img src="${jogador.imagem}" alt="Foto de ${jogador.nome}" loading="lazy">
      <h3>${jogador.nome}</h3>
      <p><strong>Posição:</strong> ${jogador.posicao}</p>
      <p><strong>Ano:</strong> ${jogador.ano}</p>
      <p><strong>Nível:</strong> ${jogador.nivel}</p>
      <p>${jogador.descricao}</p>
      <button class="btn ver-mais" data-id="${jogador.id}">VER MAIS →</button>
    </article>
  `).join("");

    listaEl.querySelectorAll(".ver-mais").forEach((botao) => {
        botao.addEventListener("click", () => {
            const id = Number(botao.dataset.id);
            const jogador = todosJogadores.find((j) => j.id === id);
            if (jogador) abrirModal(jogador);
        });
    });
}

// --- MODAL ---
function abrirModal(jogador) {
    if (!modal || !modalConteudo) return;

    modalConteudo.innerHTML = `
    <h3>${jogador.nome}</h3>
    <img src="${jogador.imagem}" alt="Foto de ${jogador.nome}">
    <p><strong>Posição:</strong> ${jogador.posicao}</p>
    <p><strong>Ano:</strong> ${jogador.ano}</p>
    <p><strong>Nível:</strong> ${jogador.nivel}</p>
    <p>${jogador.descricao}</p>
    <p><strong>Curiosidade:</strong> ${jogador.curiosidade}</p>
  `;
    modal.showModal();
}

if (btnFecharModal) {
    btnFecharModal.addEventListener("click", () => modal.close());
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.close();
    });
}

// --- FILTROS POR BOTÃO ---
botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach((b) => b.classList.remove("ativo"));
        botao.classList.add("ativo");
        exibirJogadores(botao.dataset.filtro);
    });
});

carregar();