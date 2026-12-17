// Modo dupla: dois jogadores no mesmo computador, sem máquina e sem cronômetro.

const casas = document.querySelectorAll(".casa");
const mensagem = document.querySelector("#mensagem");
const info = document.querySelector("#info");
const campoNomeX = document.querySelector("#nome-x");
const campoNomeO = document.querySelector("#nome-o");
const botaoNovaRodada = document.querySelector("#nova-rodada");
const botaoZerar = document.querySelector("#zerar-placar");
const vezSimbolo = document.querySelector("#vez-simbolo");
const vezNome = document.querySelector("#vez-nome");
const placarNomeX = document.querySelector("#placar-nome-x");
const placarNomeO = document.querySelector("#placar-nome-o");
const placarX = document.querySelector("#placar-x");
const placarO = document.querySelector("#placar-o");
const placarEmpates = document.querySelector("#placar-empates");
const linhaX = document.querySelector("#linha-x");
const linhaO = document.querySelector("#linha-o");
const alerta = document.querySelector("#alerta-rodada");
const alertaTitulo = document.querySelector("#alerta-titulo");
const alertaTexto = document.querySelector("#alerta-texto");
const botaoAlertaProxima = document.querySelector("#alerta-proxima");
const botaoAlertaFechar = document.querySelector("#alerta-fechar");

const combinacoesVencedoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let vez = "X";
let quemComeca = "X";
let rodada = 1;
let rodadaTerminou = false;
let placar = { X: 0, O: 0, empates: 0 };

for (let i = 0; i < casas.length; i++) {
    casas[i].addEventListener("click", function () {
        jogar(i);
    });
}

campoNomeX.addEventListener("input", atualizarTela);
campoNomeO.addEventListener("input", atualizarTela);

botaoNovaRodada.addEventListener("click", function () {
    novaRodada();
});

botaoZerar.addEventListener("click", function () {
    placar = { X: 0, O: 0, empates: 0 };
    rodada = 0;
    quemComeca = "O"; // novaRodada troca para X
    novaRodada();
});

botaoAlertaProxima.addEventListener("click", function () {
    esconderAlerta();
    novaRodada();
});

botaoAlertaFechar.addEventListener("click", function () {
    esconderAlerta();
});

atualizarTela();

function nomeDe(simbolo) {
    let campo = simbolo === "X" ? campoNomeX : campoNomeO;
    let nome = campo.value.trim();

    if (nome === "") {
        return "Jogador " + simbolo;
    }

    return nome;
}

function jogar(indice) {
    if (rodadaTerminou || tabuleiro[indice] !== "") {
        return;
    }

    tabuleiro[indice] = vez;
    casas[indice].textContent = vez;
    casas[indice].classList.add(vez === "X" ? "x" : "o");

    let linha = linhaVencedora(vez);

    if (linha !== null) {
        for (let i = 0; i < linha.length; i++) {
            casas[linha[i]].classList.add("vencedora");
        }

        placar[vez] = placar[vez] + 1;
        rodadaTerminou = true;
        mensagem.textContent = nomeDe(vez) + " venceu a rodada!";
        atualizarTela();
        mostrarAlerta(nomeDe(vez) + " venceu!", "Placar: " + placarTexto());
        return;
    }

    if (tabuleiro.indexOf("") === -1) {
        placar.empates = placar.empates + 1;
        rodadaTerminou = true;
        mensagem.textContent = "Empate!";
        atualizarTela();
        mostrarAlerta("Empate!", "Ninguém venceu essa. Placar: " + placarTexto());
        return;
    }

    vez = vez === "X" ? "O" : "X";
    atualizarTela();
}

function linhaVencedora(simbolo) {
    for (let i = 0; i < combinacoesVencedoras.length; i++) {
        let linha = combinacoesVencedoras[i];

        if (tabuleiro[linha[0]] === simbolo && tabuleiro[linha[1]] === simbolo && tabuleiro[linha[2]] === simbolo) {
            return linha;
        }
    }

    return null;
}

function novaRodada() {
    rodada = rodada + 1;
    quemComeca = quemComeca === "X" ? "O" : "X";
    vez = quemComeca;
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    rodadaTerminou = false;

    for (let i = 0; i < casas.length; i++) {
        casas[i].textContent = "";
        casas[i].classList.remove("x", "o", "vencedora");
    }

    esconderAlerta();
    atualizarTela();
}

function placarTexto() {
    return nomeDe("X") + " " + placar.X + " × " + placar.O + " " + nomeDe("O");
}

function atualizarTela() {
    info.textContent = "Rodada " + rodada + " · " + quemComeca + " começa";

    if (!rodadaTerminou) {
        mensagem.textContent = "Vez de " + nomeDe(vez);
    }

    vezSimbolo.textContent = vez;
    vezSimbolo.classList.toggle("x", vez === "X");
    vezSimbolo.classList.toggle("o", vez === "O");
    vezNome.textContent = rodadaTerminou ? "Rodada encerrada" : nomeDe(vez);

    placarNomeX.textContent = nomeDe("X");
    placarNomeO.textContent = nomeDe("O");
    placarX.textContent = placar.X;
    placarO.textContent = placar.O;
    placarEmpates.textContent = placar.empates;

    linhaX.classList.toggle("vez", !rodadaTerminou && vez === "X");
    linhaO.classList.toggle("vez", !rodadaTerminou && vez === "O");
}

function mostrarAlerta(titulo, texto) {
    alertaTitulo.textContent = titulo;
    alertaTexto.textContent = texto;
    alerta.classList.add("aberto");
    alerta.setAttribute("aria-hidden", "false");
    botaoAlertaProxima.focus();
}

function esconderAlerta() {
    alerta.classList.remove("aberto");
    alerta.setAttribute("aria-hidden", "true");
}
