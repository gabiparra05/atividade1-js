
const leia =require('readline-sync')

let salario, abono

salario = leia.questionInt("Digite o salario: ");

abono = leia.questionInt("Digite o abono: " )

console.log("Exibe o novo salário: " +(abono+salario))