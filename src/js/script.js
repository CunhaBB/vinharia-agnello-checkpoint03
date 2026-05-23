const vinhos = [
    { nome: "Agnello Rosé D'Été", estoque: 3 },
    { nome: "Pétalas de Quartz", estoque: 10 },
    { nome: "Cabernet Sauvignon", estoque: 7 },
    { nome: "Casillero del Diablo", estoque: 13 }
];

const container = document.querySelector(".container");
const botaoCadastro = document.getElementById("cadastro");
const botaoSobre = document.getElementById("sobre");

function validarEntrada(texto) {
    while (!texto || texto.trim() === "") {
        texto = prompt("Entrada inválida. Digite novamente:");
    }
    return texto.trim();
}

function validarNumero(numero) {
    while (isNaN(numero) || numero < 0) {
        numero = Number(prompt("Digite um número válido:"));
    }
    return numero;
}

function criarCard(vinho) {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${vinho.nome}</h3>
        <h4 class="estoque">Estoque:</h4>
        <p class="qtd">${vinho.estoque}</p>
    `;

    container.appendChild(card);
}

botaoCadastro.addEventListener("click", function (event) {
    event.preventDefault();

    let continuar = true;
    let totalEstoqueBaixo = 1;
    let contador = 0;

    while (continuar) {
        let nome = validarEntrada(prompt("Digite o nome do vinho:"));
        let quantidade = validarNumero(Number(prompt("Digite o estoque:")));

        const novoVinho = { nome, estoque: quantidade };
        vinhos.push(novoVinho);

        criarCard(novoVinho);

        contador++;

        if (quantidade < 5) {
            totalEstoqueBaixo++;
        }

        let resposta = validarEntrada(prompt("Deseja cadastrar outro vinho? (sim/não)"));

        if (resposta.toLowerCase() !== "sim") {
            continuar = false;
        }
    }

    const estoqueTotal = vinhos.reduce((total, vinho) => total + vinho.estoque, 0);

    alert(
        " RELATÓRIO " +
        "\nNovos cadastrados: " + contador +
        "\nEstoque baixo: " + totalEstoqueBaixo +
        "\nEstoque total: " + estoqueTotal
    );
});

botaoSobre.addEventListener ("click", function () {
    alert("A Vinharia Agnello é um sistema de cadastro de vinhos que permite registrar informações, controlar o estoque e classificar automaticamente cada vinho de acordo com a sua safra, oferecendo uma gestão prática e organizada.")
});