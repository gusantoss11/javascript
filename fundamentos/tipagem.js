/**
 * tutorial de js
 */
console.log("strings")
let nome = "Miguel"
console.log(typeof (nome))
console.log(nome)
console.log(nome.replace("Miguel", "Estorce"))
// concatenação (união)
console.log("Aluno: " + nome) // não usar dessa forma 
console.log(`professor: ${nome}`) // forma mais segura

console.log("Numeros → → → → → → ")
let peso = 57
let altura = 1.85
console.log(typeof (peso))
console.log(typeof (altura))
console.log(Number.isInteger(peso))
console.log(Number.isInteger(altura))

//calculo imc
let imc
imc = peso / (altura * altura)
console.log(`IMC: ${imc.toFixed(2)}`)

//ATENÇÃO
console.log(10 / 0)
console.log("3" + 2)
console.log("3" - 2)
console.log("3x" - 2)
console.log("3" * 2)
console.log("10" / 2)
console.log(0.5 + 0.5)
console.log(0.1 + 0.2)
console.log(0.1 + 0.7)
console.log("Boleanos → → → → → →")
let led = false
typeof (led)
console.log("comparadores especiais")
let x = 2
let y = "2"
console.log(typeof (x))
console.log(typeof (y))
console.log(x == y)
console.log(x === y)

console.log("problemas no uso do var >>>>>>>>>")
console.log("var permite redeclarar uma variavel ")
var media = 9
console.log(typeof (media))
console.log(media)
var media = 8
console.log(typeof (media))
console.log(media)

//uso de chaves na linguagem de JS
let mediaFinal = 3
console.log(`MÉDIA: ${mediaFinal}`)
if (mediaFinal < 5)
    console.log("REPROVADO")
else
    console.log("APROVADO")
console.log("Emitir Certificado ") // não processado na estrutura


for (let i = 1; i < 10; i++)
    console.log(1)
console.log("não processado na estrutura for")