let cardContainer = document.querySelector(".card-container");
let dados = [];

async function carregarDados() {
    let resposta = await fetch("linguagens.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciarBusca() {
    const inputBusca = document.querySelector('header div input');
    const termoBusca = inputBusca.value.toLowerCase();

    if (!termoBusca) {
        renderizarCards(dados);
        return;
    }

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ''; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let articles = document.createElement("article");
        articles.classList.add("card");
        articles.innerHTML = `
        <h2>O que é ${dado.nome}?</h2>
        <p>${dado.ano}</p>
        <p>
            <strong>${dado.nome}</strong> ${dado.descricao}
        </p>
        <a href="${dado.link}" target=_blank">Saiba mais</a>        
        `;
        cardContainer.appendChild(articles);
    }
}

carregarDados(); // Chama a função para carregar os dados assim que o script for executado