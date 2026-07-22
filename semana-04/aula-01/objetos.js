const produto = {
    nome: "Notebook",
    preco: 3000,
    estoque: true,
    "fornecedor principal": "Dell",
    12345: "Código do produto",
    "$ segundo-fornecedor": "hp"
}

//console.log("objeto produto:" + produto);

//acesso por notacao de ponto
console.log(produto.nome);

//acesso por notacao de colchetes
console.log(produto["fornecedor principal"]);


//Alterar propriedade do objeto

produto.preco = 2500;
console.log("objeto após alteracao de preço: " + produto.preco);

produto["fornecedor principal"] = "Lenovo";
console.log("objeto após alteracao do fornecedor principal: " + produto["fornecedor principal"]);


//Adicionando nova propriedade ao objeto
produto.peso = 3.5;
produto.cor = "cinza";
produto.memoria = "16GB";
produto["tamanho da tela"] = "15.6 polegadas";
produto["$processador"] = "Intel i7";

console.log("objeto após adição de novas propriedades: " + produto.peso + ", " + produto.cor + ", " + produto.memoria + ", " + produto["tamanho da tela"] + ", " + produto["$processador"]);


//remover propriedade do objeto
delete produto.estoque;
console.log("objeto após remoção da propriedade estoque: " + produto.estoque);

//ARRAY DE OBJETOS  
const arrayProdutos = [
    {
        nome: "Notebook",
        preco: 3000,
        estoque: true
    },
    {
        nome: "Smartphone",
        preco: 1500,
        estoque: true
    },
    {
        nome: "Notebook",
        preco: 3000,
        estoque: true,
        "fornecedor principal": "Dell",
        12345: "Código do produto",
        "$ segundo-fornecedor": "hp"
    }
]

//acesso a um objeto dentro do array
console.log("Acessando o nome do primeiro produto do array: " + arrayProdutos[0].nome);

//adicionar a um objeto dentro do array
arrayProdutos.push( {
    nome: "Tablet",
    preco: 2000,
    estoque: true
} );

console.log("Acessando o array de produtos após a adição de um novo produto: " + arrayProdutos[3].preco);

//remover um objeto do array
arrayProdutos.pop();
console.log("Acessando o array de produtos após a remoção do último produto: " + arrayProdutos.length);

arrayProdutos.splice(1, 1);
console.log("Acessando o array de produtos após a remoção do segundo produto: " + arrayProdutos.length);

//alterar um objeto dentro do array
arrayProdutos[0].preco = 2800;
console.log("Acessando o array de produtos após a alteração do preço do primeiro produto: " + arrayProdutos[0].preco);

//percorrer o array de objetos
for (let i = 0; i < arrayProdutos.length; i++) {
    console.log("Percorrendo o array de produtos: " + arrayProdutos[i].nome + " - " + arrayProdutos[i].preco);
}

//Ex.1 
const livro = {
    titulo: "Harry Potter e o cálice de fogo",
    autor: "J.K. Rowling"
}

console.log("Ex.1 - Acessando o título do livro: " + livro.titulo); 
console.log("Ex.1 - Acessando o autor do livro: " + livro.autor);

livro.genero = "Fantasia";
console.log("Ex.1 - Acessando o gênero do livro: " + livro.genero);