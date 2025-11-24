let cardContainer = document.querySelector(".card-container")

let dados = [];

async function iniciarBusca() {
    const termoBusca = document.getElementById('input-busca').value.toLowerCase();

    if (dados.length === 0) {
        try {
            let resposta = await fetch("bandas.json");
            dados = await resposta.json();
        } catch (error) {
            console.log(error);
            return;
        }
    }

    const dadosFiltrados = dados.filter(dado => dado.nome.toLowerCase().includes(termoBusca));

    cardContainer.innerHTML = '';
    renderizaCard(dadosFiltrados);
}

function renderizaCard(dados) {
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");

        cardContainer.appendChild(article);
    }
}
