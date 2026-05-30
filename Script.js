const jogadores = [
    { nome: "Lucas", pontos: 5.5 },
    { nome: "João", pontos: 4.0 },
    { nome: "Maria", pontos: 3.5 },
    { nome: "Pedro", pontos: 2.0 }
];

function atualizarTabela() {

    jogadores.sort((a, b) => b.pontos - a.pontos);

    const ranking = document.getElementById("ranking");
    ranking.innerHTML = "";

    jogadores.forEach((jogador, index) => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${index + 1}</td>
            <td>${jogador.nome}</td>
            <td>${jogador.pontos}</td>
        `;

        ranking.appendChild(linha);
    });
}

atualizarTabela();



