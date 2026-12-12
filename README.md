# Mostra Campus | Jogo da Velha

Projeto desenvolvido para a **Mostra Campus 2026.2 da UNINASSAU Caruaru**, como uma forma interativa de apresentar o curso de **Análise e Desenvolvimento de Sistemas (ADS)** aos visitantes do evento.

A proposta foi unir tecnologia e diversão em uma experiência simples: um jogo da velha no qual o visitante desafia uma máquina praticamente imbatível.

## Sobre o projeto

O projeto tem duas páginas, com visual escuro e uma navegação no topo para trocar de modo:

- **Contra a máquina** (`index.html`): o visitante desafia o computador;
- **Em dupla** (`dupla.html`): dois jogadores no mesmo computador, com placar, sem máquina e sem cronômetro. A cada rodada, quem começa troca.

No jogo, o visitante informa seu nome, escolhe entre **X** ou **O** e tem 15 segundos para tentar vencer o computador.

O computador normalmente joga de forma perfeita (algoritmo minimax), sendo impossível de vencer. Porém, cada partida tem 10% de chance (sorteada) de a máquina "se distrair" e jogar de forma simples: se puder ganhar na hora, ela ganha; senão, escolhe uma casa vazia. Nessas partidas o visitante pode vencer e entrar no ranking. A chance pode ser ajustada na constante `CHANCE_MODO_FACIL` do `script.js`.

## Funcionalidades

- Modo em dupla para jogar com um amigo, com placar de vitórias e empates;
- Identificação do jogador;
- Contador de partidas jogadas por cada jogador (salvo no navegador);
- Escolha entre X e O;
- Partidas contra o computador;
- Computador imbatível, com 10% de chance sorteada de vitória em cada partida;
- Cronômetro de 15 segundos;
- Avisos de vitória, derrota e empate;
- Ranking com os 10 melhores vencedores;
- Ranking de tentativas com os 10 jogadores que mais jogaram, mesmo sem vencer;
- Classificação pelo menor tempo de vitória;
- Ranking salvo localmente no navegador;
- Opção de reiniciar a partida;
- Opção de iniciar um jogo com um novo participante.

## Tecnologias utilizadas

O projeto foi desenvolvido utilizando:

- HTML5
- CSS3
- JavaScript
- LocalStorage

Não foram utilizados frameworks ou bibliotecas JavaScript.

## Como jogar

1. Clique em **Escolher nome** e informe seu nome.
2. Escolha se deseja jogar com **X** ou **O**.
3. Clique em **Iniciar jogo**.
4. Tente formar uma sequência de três símbolos antes do computador.
5. Você terá **15 segundos** para concluir o desafio.

Quem escolhe X ou O sempre começa a partida. O computador só joga depois da primeira jogada do usuário.

Caso o jogador vença, seu nome e tempo poderão entrar no ranking. Quanto mais rápida a vitória, melhor será sua posição.

## Ranking

O ranking registra até **10 vencedores**.

Somente jogadores que venceram o computador são adicionados. Derrotas, empates e partidas encerradas pelo tempo não entram na classificação.

Há também a aba **Tentativas**, que mostra os 10 jogadores com mais partidas jogadas, vencendo ou não.

Os resultados ficam armazenados no navegador através do `localStorage`.

## Estrutura do projeto

```text
mostra-campus-jogo-da-velha/
│
├── index.html
├── dupla.html
├── style.css
├── script.js
├── dupla.js
├── fundo.jpg
├── pin-mostra-campus.png
└── logo-mostra-campus.png