/*
1. Ao carregar a página:
 1.1. Gerar um número aleatório entre 1 e 100 e armazená-lo
 em uma variável.
 1.2. Definir o número máximo de tentativas.
 1.3. Inicializar o contador de tentativas.
2. Ao clicar no botão "chutar":
 2.1. Capturar o valor inserido no input (palpite do jogador)
 2.2. Validar se o palpite é um número válido entre 1 e 100.
3. Comparar o palpite com o número secreto e exibir uma mensagem:
 3.1. "Voce acertou!" (e o jogo termina).
 3.2. "O número secreto é maior" (e o jogador continua tentando).
 3.3. "O número secreto é menor" (e o jogador continua tentando).
4. Decrementar o contador de tentativas.
5. Exibir o número de tentativas restantes.
6. Se o jogador atingir o número máximo de tentativas, o jogo 
termina com a mensagem "Voce perdeu! O número secreto era X".
*/

function obterNumeroAleatorio(min, max) {
    min = Math.ceil(0);
    max = Math.floor(101);
    return Math.floor(Math.random() * (max - min) + min);
}
const numeroMaximoTentativas = 10;
let numeroTentativasRestantes = numeroMaximoTentativas;
const numeroSecreto = obterNumeroAleatorio();

document.getElementById("chutar").onclick = function () {
    const palpite = parseInt(document.getElementById("valor").value);
    const mensagemElemento = document.getElementById("resultado");

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagemElemento.textContent = "Por favor, insira um número válido entre 1 e 100.";
        return;
    }
    if (palpite === numeroSecreto) {
        mensagemElemento.textContent = "Você acertou!";
    } else {
        numeroTentativasRestantes--;
        if (numeroTentativasRestantes === 0) {
            mensagemElemento.textContent = "Você perdeu! O número secreto era " + numeroSecreto;
        } else {
            if (palpite < numeroSecreto) {
                mensagemElemento.textContent = "O número secreto é maior";
            } else {
                mensagemElemento.textContent = "O número secreto é menor";
            }
        }
    }
    document.getElementById("tentativas-restantes").textContent = "Tentativas restantes: " + numeroTentativasRestantes;
};

