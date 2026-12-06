// data/curiosidades.mjs
// Módulo ES - busca os dados dos 15 jogadores no JSON local

export async function getJogadores() {
  try {
    const resposta = await fetch("dados/jogadores.json");

    if (!resposta.ok) {
      throw new Error(`Erro ao carregar JSON: ${resposta.status}`);
    }

    const dados = await resposta.json();
    return dados;

  } catch (erro) {
    console.error("Erro no fetch dos jogadores:", erro);
    return [];
  }
}