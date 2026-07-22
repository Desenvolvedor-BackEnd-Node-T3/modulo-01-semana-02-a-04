//DIFERENCAS ENTRA A PALAVRA-CHAVE VAR, LET E CONST

//VAR:
// - Não respeita escopo de bloco
// - Permite redeclaração
// - Permite reatribuição
// - Sofre hoisting
var idade = 26;
idade = 25;
console.log("idade 1: " + idade); //26

if(true){
    var nome = "julia";
}

console.log(nome); //julia

var idade = 50;
console.log("idade 2: " + idade); //50

//HOISTING
console.log(matricula);

var matricula = 123456;

//LET:
// - Respeita escopo de bloco
// - Não permite redeclaração
// - Permite reatribuição
// - Sofre hoisting, mas não é inicializada
if(true){
    let nome2 = "Ana";
}

//console.log(nome2); //julia

let aula = "Alessandra";
//let aula = "João";

console.log(aula); 

aula = "Lucas";
console.log(aula);

//CONST:

const idade3 = 10;
idade3 = 50;

if(true){
    const curso = "logistica";
}

console.log(curso); //julia