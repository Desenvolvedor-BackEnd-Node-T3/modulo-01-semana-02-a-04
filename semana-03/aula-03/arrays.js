const alunos = [
    'João', 
    'Maria',
    'Pedro', 
    'Ana', 
    'Lucas'
];

console.log("Lista de alunos array completo: " + alunos);

//tamanho do array ou qtd de elementos
console.log("Tamanho de ARRAY de alunos: " + alunos.length);

//Acessar manualmente cada elemento do array
console.log("Acessando o elemento do meu array no indice 2: " + alunos[2]);

alunos[3] = "Lucienne";
console.log("Acessando o elemento do meu array no indice 3: " + alunos[3]);

//Percorrendo o array com FOR
for(let i = 0; i < alunos.length; i++){
    console.log("Aluno(a): " + alunos[i]);
}
console.log("---------------------------------------------")
const frutas = ["banana", "maçã", "laranja", "uva", "abacaxi"];
console.log("Lista de frutas array completo: " + frutas);
console.log("Tamanho de ARRAY de frutas: " + frutas.length);
console.log("Acessando o elemento do meu array no indice 2: " + frutas[2]);

//FiNAL
frutas.push("morango", "limão");
console.log("Lista de frutas array completo após push: " + frutas);

frutas.pop();
console.log("Lista de frutas array completo após pop: " + frutas);

//INICIo
frutas.unshift("mamão", "kiwi");
console.log("Lista de frutas array completo após unshift: " + frutas);

frutas.shift();
console.log("Lista de frutas array completo após shift: " + frutas);

console.log("O índice do elemento banana é: " + frutas.indexOf("julia"));

console.log("O array de frutas inclui laranja? " + frutas.includes("julia"));

//SPLICE - CORINGA
const linguagens = ['HTML', 'CSS', 'JS', 'PHP', 'Python'];

// Remove 2 itens a partir do índice 1 ('CSS' e 'JS')
linguagens.splice(1, 2);

console.log(linguagens); // Resultado: ['HTML', 'PHP', 'Python']

// 2. Apenas Inserir Elementos
const produtos = ['Camisa', 'Calça'];

produtos.splice(1, 0, 'Meia', 'Boné');

console.log(produtos);

// 3. Substituir Elementos
const cores = ['azul', 'verde', 'vermelho'];

cores.splice(1, 1, 'amarelo');

console.log(cores); 