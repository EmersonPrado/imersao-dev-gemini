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
        if (dado.comeco_fim[1] === null) {
            atividade.textContent = `Atividade: desde ${dado.comeco_fim[0]}`;
        } else {
            atividade.textContent = `Atividade: de ${dado.comeco_fim[0]} a ${dado.comeco_fim[1]}`;
        }
        article.appendChild(atividade);

        mostraParagrafo("História", article, dado.historia);
        mostraLista("Estilos", article, dado.estilos);
        mostraLista("Foi influenciado(a) por", article, dado.influenciadores);
        mostraLista("Influenciou", article, dado.influenciados);
        mostraLista("Músicas", article, dado.musicas, true);
        mostraLista("Referências", article, dado.refs, true);

        cardContainer.appendChild(article);
    }
}

function mostraParagrafo(nome, elemento, texto) {
    let cabecalho = document.createElement("h3");
    cabecalho.textContent = nome;
    elemento.appendChild(cabecalho);

    let conteudo = document.createElement("p");
    conteudo.textContent = texto;

    elemento.appendChild(conteudo);
}

function mostraLista(nome, elemento, lista, link=false) {
    let cabecalho = document.createElement("h3");
    cabecalho.textContent = nome;
    elemento.appendChild(cabecalho);

    let conteudo = document.createElement("ul");
    if (!link) {
        for (let item of lista) {
            let li = document.createElement("li");
            li.textContent = item;
            conteudo.appendChild(li);
        }
    } else {
        for (let item in lista) {
            let li = document.createElement("li");
            let link = document.createElement("a");
            link.href = lista[item];
            link.textContent = item;
            li.appendChild(link);
            conteudo.appendChild(li);
        }
    }

    elemento.appendChild(conteudo);
}
