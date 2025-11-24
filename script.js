let dados = [];

async function iniciarBusca() {
    if (dados.length === 0) {
        try {
            let resposta = await fetch("bandas.json");
            dados = await resposta.json();
        } catch (error) {
            console.log(error);
            return;
        }
    }
}
