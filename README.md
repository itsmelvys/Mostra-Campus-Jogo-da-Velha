<div align="center">

# ❌ Jogo da Velha ⭕

**Você contra uma máquina que quase nunca perde. Ou contra aquele amigo que acha que joga bem.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Feito por alunos de **Análise e Desenvolvimento de Sistemas** da UNINASSAU Caruaru,
com HTML, CSS e JavaScript puro, sem nenhum framework.

</div>

---

## 🎮 Modos de jogo

| | Modo | Como funciona |
|:-:|---|---|
| 🤖 | **Contra a máquina**<br>`index.html` | Você informa seu nome, escolhe X ou O e tem **15 segundos** para tentar vencer o computador. |
| 👥 | **Em dupla**<br>`dupla.html` | Duas pessoas no mesmo computador, com placar e sem cronômetro. A cada rodada, quem começa troca. |

Dá pra trocar de modo a qualquer momento pelo menu no topo da página.

## 🧠 A máquina

O computador usa o algoritmo **minimax**: ele analisa todas as jogadas possíveis e escolhe sempre a melhor. Na prática, é impossível ganhar dele.

**Mas tem um porém.** 🍀 Cada partida tem **10% de chance**, sorteada, de a máquina "se distrair" e jogar de um jeito simples: se puder ganhar na hora, ela ganha; se não, escolhe qualquer casa vazia. É nessas partidas que dá pra vencer e entrar no ranking.

> [!TIP]
> Quer deixar o jogo mais fácil ou mais difícil? Mude o valor da constante no `script.js`:
> ```js
> const CHANCE_MODO_FACIL = 0.1; // 0.1 = 10% de chance
> ```

## ✨ Funcionalidades

- 👥 Modo em dupla, com placar de vitórias e empates
- 🙋 Identificação do jogador pelo nome
- ❌⭕ Escolha entre X e O
- 🤖 Computador imbatível, com 10% de chance de vitória por partida
- ⏱️ Cronômetro de 15 segundos
- 🔔 Avisos de vitória, derrota e empate
- 🏆 Ranking com os 10 vencedores mais rápidos
- 💪 Ranking de tentativas com os 10 que mais jogaram, mesmo sem vencer
- 🔢 Contador de partidas de cada jogador
- 💾 Tudo salvo no próprio navegador
- 🔄 Reiniciar a partida ou começar com outro jogador

## 🕹️ Como jogar

1. Clique em **Escolher nome** e digite seu nome.
2. Escolha se quer jogar com **X** ou **O**.
3. Clique em **Iniciar jogo**.
4. Forme uma sequência de três símbolos antes do computador.
5. Seja rápido: você tem **15 segundos**! ⏳

Você sempre começa a partida, com X ou com O. O computador só joga depois da sua primeira jogada.

## 🏆 Ranking

| Aba | O que mostra |
|---|---|
| **Vencedores** | Os 10 jogadores que venceram a máquina, do mais rápido para o mais lento. |
| **Tentativas** | Os 10 jogadores que mais jogaram, tenham vencido ou não. |

Só entra no ranking de vencedores quem ganhou da máquina. Derrotas, empates e partidas que terminaram pelo tempo ficam de fora.

Os dados ficam salvos no navegador com o `localStorage`, então continuam lá mesmo depois de fechar a página.

## 🚀 Como rodar

Não precisa instalar nada.

```bash
git clone https://github.com/itsmelvys/Mostra-Campus-Jogo-da-Velha.git
```

Depois é só abrir o `index.html` no navegador. Pronto! 🎉

## 📁 Estrutura do projeto

```text
📦 jogo-da-velha
 ┣ 📜 index.html   → contra a máquina
 ┣ 📜 dupla.html   → em dupla
 ┣ 🎨 style.css    → visual das duas páginas
 ┣ ⚙️ script.js    → lógica contra a máquina (minimax, ranking, cronômetro)
 ┣ ⚙️ dupla.js     → lógica do modo em dupla
 ┗ 🖼️ fundo.jpg
```

---

<div align="center">

Feito com 💙 e muitas partidas perdidas para a máquina.

</div>
