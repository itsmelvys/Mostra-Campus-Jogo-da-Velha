# Jogo da Velha

Um jogo da velha feito com HTML, CSS e JavaScript puro, criado por alunos de **Análise e Desenvolvimento de Sistemas (ADS)** da UNINASSAU Caruaru.

A ideia é simples: você contra uma máquina que praticamente não perde. Ou, se preferir, você contra um amigo.

## Modos de jogo

O jogo tem duas páginas, com visual escuro e um menu no topo para trocar de modo:

- **Contra a máquina** (`index.html`): você desafia o computador;
- **Em dupla** (`dupla.html`): duas pessoas jogam no mesmo computador, com placar e sem cronômetro. A cada rodada, quem começa troca.

## Contra a máquina

Você informa seu nome, escolhe entre **X** ou **O** e tem 15 segundos para tentar vencer.

O computador usa o algoritmo minimax e joga de forma perfeita, então na maior parte das vezes é impossível ganhar dele. Mas cada partida tem 10% de chance (sorteada) de a máquina "se distrair" e jogar de um jeito simples: se puder ganhar na hora, ela ganha; se não, escolhe uma casa vazia. É nessas partidas que dá pra vencer e entrar no ranking.

Quer deixar mais fácil ou mais difícil? É só mudar a constante `CHANCE_MODO_FACIL` no `script.js`.

## Funcionalidades

- Modo em dupla, com placar de vitórias e empates;
- Identificação do jogador pelo nome;
- Escolha entre X e O;
- Computador imbatível, com 10% de chance de vitória sorteada em cada partida;
- Cronômetro de 15 segundos;
- Avisos de vitória, derrota e empate;
- Ranking com os 10 vencedores mais rápidos;
- Ranking de tentativas com os 10 jogadores que mais jogaram, mesmo sem vencer;
- Contador de partidas de cada jogador;
- Tudo salvo no próprio navegador;
- Opção de reiniciar a partida ou começar com outro jogador.

## Como jogar

1. Clique em **Escolher nome** e informe seu nome.
2. Escolha se quer jogar com **X** ou **O**.
3. Clique em **Iniciar jogo**.
4. Tente formar uma sequência de três símbolos antes do computador.
5. Você tem **15 segundos** para isso.

Você sempre começa a partida, seja com X ou com O. O computador só joga depois da sua primeira jogada.

## Ranking

O ranking guarda até **10 vencedores**, ordenados pelo menor tempo de vitória. Só entra quem venceu a máquina: derrotas, empates e partidas que acabaram pelo tempo ficam de fora.

A aba **Tentativas** mostra os 10 jogadores que mais jogaram, tenham vencido ou não.

Os dados ficam salvos no navegador, usando o `localStorage`.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- LocalStorage

Nenhum framework ou biblioteca foi usado.

## Como rodar

Não precisa instalar nada: basta abrir o `index.html` no navegador.

## Estrutura do projeto

```text
jogo-da-velha/
│
├── index.html   (contra a máquina)
├── dupla.html   (em dupla)
├── style.css
├── script.js
├── dupla.js
└── fundo.jpg
```
