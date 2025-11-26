/**
 * Estudo das funções
 * @author Gustavo Santos
 */

// função simples 
function hello() {
    console.log("Hello function")
}

console.log(typeof(hello))
hello()

//funções anonima
//podemops usar a let ou consty para criar umafunção 
//anonima a vantagem de criar funções desta forma
//é armazenar o resultado da execução
const hello2 =  function (){
    console.log("hello função anonima")
}
console.log(typeof(hello2))
hello2()

// Simplificado da função anônima (arrow function) >>>>>>>>>
// function () simplificado para:  () =>
const hello3 = () => {
    console.log("Hello função anonima simplificado")
}
console.log(typeof(hello3))
hello3()

// simplificado 2 da função anonima → → → → → →
//neste caso só uma linha de codigo é processada
//
const hello4 = _=> console.log ("Hello função anonima simplificada 2")

console.log(typeof (hello4))
hello4()

//função com parametros e retorno → → → → → →
function somar(num1, num2){
    return console.log(num1 + num2)
}

console.log(typeof(somar))
somar(2, 2)
