
console.log("Jogo da memória iniciado!");

const tabuleiro = document.getElementById("tabuleiro");
const reiniciar = document.getElementById("reiniciar");
const contador = document.getElementById("tentativas");

const cartas = [
    // Coloque aqui os nomes das suas 18 fotos, cada uma duas vezes.
    "jose levi.png",
    "jose levi.png",
    "Vó Raimunda.png",
    "Vó Raimunda.png",
    "Vô Raimundo.png",
    "Vô Raimundo.png",
    "Albeli.png", 
    "Albeli.png", 
    "Alberlan.png", 
    "Alberlan.png", 
    "Sabrina.png", 
    "Sabrina.png"
];

function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

let primeiraCarta = null;
let segundaCarta = null;
let bloqueioTabuleiro = false;
let tentativas = 0;

function criarTabuleiro() {
    tabuleiro.innerHTML = "";

    embaralhar(cartas);

    cartas.forEach((imagem) => {
        const carta = document.createElement("div");

        carta.classList.add("carta");
        carta.textContent = "?";

        carta.addEventListener("click", () => {
            if (bloqueioTabuleiro || carta.querySelector("img")) {
                return;
            }

            carta.textContent = "";

            const foto = document.createElement("img");
            foto.src = "imagens/" + imagem;
            foto.alt = "Foto da família";
            foto.style.width = "100%";
            foto.style.height = "100%";
            foto.style.objectFit = "cover";

            carta.appendChild(foto);

            if (primeiraCarta === null) {
                primeiraCarta = carta;
            } else {
                segundaCarta = carta;
                bloqueioTabuleiro = true;

                tentativas++;
                contador.textContent = tentativas;

                const imagem1 = primeiraCarta.querySelector("img").src;
                const imagem2 = segundaCarta.querySelector("img").src;

                if (imagem1 === imagem2) {
                    primeiraCarta = null;
                    segundaCarta = null;
                    bloqueioTabuleiro = false;
                } else {
                    setTimeout(() => {
                        primeiraCarta.querySelector("img").remove();
                        segundaCarta.querySelector("img").remove();

                        primeiraCarta.textContent = "?";
                        segundaCarta.textContent = "?";

                        primeiraCarta = null;
                        segundaCarta = null;
                        bloqueioTabuleiro = false;
                    }, 1000);
                }
            }
        });

        tabuleiro.appendChild(carta);
    });

    const cartasCriadas = document.querySelectorAll(".carta");
    console.log("Quantidade de cartas:", cartasCriadas.length);
}

criarTabuleiro();

reiniciar.addEventListener("click", () => {
    tentativas = 0;
    contador.textContent = tentativas;

    primeiraCarta = null;
    segundaCarta = null;
    bloqueioTabuleiro = false;

    criarTabuleiro();
});