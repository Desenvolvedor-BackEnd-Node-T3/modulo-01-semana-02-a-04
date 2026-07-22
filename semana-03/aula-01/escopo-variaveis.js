
//ESCOPO GLOBAL DE VARIAVEL
const empresa = "Senai";

function mostrarEmpresa(){
    console.log(empresa);
}

mostrarEmpresa();

console.log(empresa);

//ESCOPO DE BLOCO - {}

if(true){
    let nome = "Julia";
}

//console.log("nome: " + nome);

// ESCOPO DE FUNÇÃO

function calcularMedia(){
    let media = 8;
    console.log("media dentro da funcao: " + media);
}

calcularMedia();

console.log("media fora da funcao: " + media);