const leia= require('readline-sync')

let nota1
let nota2
let nota3
let nota4

nota1=leia.questionFloat("digite a nota 1: ")
nota2=leia.questionFloat('digite a nota 2: ')
nota3=leia.questionFloat('digite a nota 3: ')
nota4=leia.questionFloat('digite a nota 4: ')

let media = (nota1+nota2+nota3+nota4)/4;
console.log("A média final é: " +media)
