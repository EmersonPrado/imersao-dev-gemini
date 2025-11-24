let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("bandas.json");
    dados = await resposta.json();
}
