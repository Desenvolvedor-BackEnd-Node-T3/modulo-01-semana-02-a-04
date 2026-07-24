const aluno = {
    nome: "Alessandra",
    idade: 20,
    curso: "backend node",
    "nota final": 9.5,
    codigoAluno: 4561,
    estaMatriculado : true
}

const alunoConvertidoJson = JSON.stringify(aluno);
console.log("aluno convertido para JSON: " + alunoConvertidoJson);

const alunoConvertidoObjeto = JSON.parse(alunoConvertidoJson);  
console.log("aluno convertido de volta para objeto: ", alunoConvertidoObjeto);

const cliente = {
    nome: "Ana",
    idade: 28,
    cidade: "Recife",
    endereco: {
        cep: 10,
        rua: "Rua A",
        numero: 100,
        estado: "PE",
        pais: "Brasil"
    }
};

console.log(cliente)

const jsonCliente = JSON.stringify(cliente);

console.log(jsonCliente);

//EX2
const json = '{"nome":"Carlos","idade":35,"cargo":"Analista"}';

const funcionario = JSON.parse(json);

console.log(funcionario.nome);
console.log(funcionario.cargo);

//Ex3
const livros = [
    { titulo: "Clean Code", autor: "Robert Martin", ano: 2008 },
    { titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", ano: 2008 },
    { titulo: "Código Limpo", autor: "Robert Martin", ano: 2009 }
];

for (let i = 0; i < livros.length; i++) {
    console.log(livros[i].titulo);
}

const alunos = [
    { nome: "João", idade: 20 },
    { nome: "Ana", idade: 22 }
];

alunos.push({
    nome: "Carlos",
    idade: 21
});

console.log(alunos);
