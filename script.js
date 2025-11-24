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

        let nome = document.createElement("h2");
        nome.textContent = dado.nome;
        article.appendChild(nome);

        let atividade = document.createElement("p");
        atividade.textContent = `Atividade: de ${dado.comeco_fim[0]} a ${dado.comeco_fim[1]}`;
        article.appendChild(atividade);

        cardContainer.appendChild(article);
    }
}
