/**
 * jogo do dado
 * @author Gustavo Santos
 * @version 1.0
 */

function jogar() {
    //a linha abaixo gera 6 numeros 
    // Math (funções matematicas)
    //.floor (converte para numeros inteiros)
    let sorteio = Math.floor(Math.random() * 6)
    console.log(sorteio)
    // uso da estrutura switch case
    switch (sorteio) {
        case 0:
            document.getElementById("face").src = "./img/face1.png"
            break
        case 1:
            document.getElementById("face").src = "./img/face2.png"
            break
        case 2:
            document.getElementById("face").src = "./img/face3.png"
            break
        case 3:
            document.getElementById("face").src = "./img/face4.png"
            break
        case 4:
            document.getElementById("face").src = "./img/face5.png"
            break
        case 5:
            document.getElementById("face").src = "./img/face6.png"
            break
    }
}
