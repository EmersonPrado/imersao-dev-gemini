let dados = [];

async function iniciarBusca() {
    if (dados.length === 0) {
        let resposta = await fetch("bandas.json");
        dados = await resposta.json();
    }
}
