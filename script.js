let numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec);

let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let load = document.getElementById("load");

let jogoAtivo = true;
let tentativas = 0;
let limite = 8;

function start() {

    if (!jogoAtivo) return;

    document.getElementById("batata").innerText = "Aguardando resultado...";
    document.getElementById("cabra").src = "https://media.tenor.com/VPCvs0KGUW8AAAAM/kermit-the-frog-kermit.gif";

    load.currentTime = 0;
    load.play();

    setTimeout(verificarResultado, 2000);
}

function verificarResultado() {

    let palpite = parseInt(document.getElementById("chute").value);
    tentativas++;

    if (isNaN(palpite)) {
        document.getElementById("batata").innerText = "Digite um número válido!";
        return;
    }

    if (numSec === palpite) {
        document.getElementById("batata").innerText = "Acertou, impressionante!";
        document.getElementById("cabra").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCj4VkrT2-SVGAAc5ccSAMUFvbO1m41WW6Eg&s";
        acerto.currentTime = 0;
        acerto.play();
        jogoAtivo = false;
    } 
    if(tentativas >= limite){
        document.getElementById("batata").innerText = "GAME OVER!!"
        document.getElementById("cabra").src = "https://64.media.tumblr.com/3c4a9793ff876e3d9e29b3218a0082de/tumblr_o781gqzdCY1umsmpio1_540.gif"
        gameover.currentTime = 0;
        gameover.play();
        jogoAtivo = false; 
    }
    
    else if(numSec < palpite){
        document.getElementById("batata").innerText = "o número é menor";
      document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
        erro.currentTime = 0;
        erro.play();
    } else {
        document.getElementById("batata").innerText = "o número é maior";
        document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
        erro.currentTime = 0;
        erro.play();
    }
}

function reset() {
    window.location.reload();
}