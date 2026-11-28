import { interesses } from "../data/interesses.mjs";

// Menu igual das outras páginas
const menuBtn = document.querySelector("#menu");
const navegacao = document.querySelector("#navegacao");
menuBtn.addEventListener("click", () => {
    navegacao.classList.toggle("aberta");
    menuBtn.textContent = navegacao.classList.contains("aberta") ? "✖" : "☰";
});

// Rodapé
document.querySelector("#ano-atual").textContent = new Date().getFullYear();
document.querySelector("#ultima-modificacao").textContent = document.lastModified;

// Mensagem de visita com localStorage
const mensagemEl = document.querySelector("#mensagem-visita");
const agora = Date.now();
const ultimaVisita = localStorage.getItem("ultimaVisitaSobre");

if (!ultimaVisita) {
    mensagemEl.textContent = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
} else {
    const dias = Math.floor((agora - Number(ultimaVisita)) / (1000 * 60 * 60 * 24));
    if (dias < 1) {
        mensagemEl.textContent = "Já voltou? Que legal!";
    } else if (dias === 1) {
        mensagemEl.textContent = "Seu último acesso foi há 1 dia.";
    } else {
        mensagemEl.textContent = `Seu último acesso foi há ${dias} dias.`;
    }
}
localStorage.setItem("ultimaVisitaSobre", agora);

// Criar os 8 cartões
const container = document.querySelector("#cartoes-interesse");

interesses.forEach((local, index) => {
    const card = document.createElement("section");
    card.classList.add("card-interesse");
    card.classList.add(`card-${index + 1}`);

    const titulo = document.createElement("h2");
    titulo.textContent = local.nome;

    const figura = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `imagens/${local.imagem}`;
    img.alt = local.nome;
    img.width = 300;
    img.height = 200;
    // Só a primeira imagem carrega rápido, o resto lazy
    img.loading = index === 0 ? "eager" : "lazy";
    figura.appendChild(img);

    const endereco = document.createElement("address");
    endereco.textContent = local.endereco;

    const descricao = document.createElement("p");
    descricao.textContent = local.descricao;

    const botao = document.createElement("button");
    botao.textContent = "Saiba Mais";
    botao.addEventListener("click", () => {
        document.querySelector("#modal-titulo").textContent = local.nome;
        document.querySelector("#modal-descricao").textContent = local.detalhes;
        document.querySelector("#modal-interesse").showModal();
    });

    card.append(titulo, figura, endereco, descricao, botao);
    container.appendChild(card);
});

// Fechar modal
const modal = document.querySelector("#modal-interesse");
document.querySelector("#fechar-modal").addEventListener("click", () => {
    modal.close();
});
// Fechar clicando fora do modal
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
});