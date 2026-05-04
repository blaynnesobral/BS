const prompt = require("prompt-sync")();

let pessoa = {
    nome: "Maria",
    idade: 30,
    professao: "Emgenheiro",
    saudacao: function() {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    } 
    
}

pessoa.saudacao();
console.log(pessoa instanceof Object);
console.log(pessoa instanceof Array);

class Pessoa {
    constructor() {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
        this.sexo = sexo; 
    }
}

const pessoa1 = new Pessoa("João", 16, 1.70, "Masculino");

console.log(pessoa1.nome);
console.log(pessoa1.idade);
console.log(pessoa1.altura);
console.log(pessoa1.sexo);

let nome = prompt("digite o nome da pessoa:");
let idade = prompt("digite a idade da pessoa:");
let altura = prompt("digite a altura da pessoa:");
let sexo = prompt("digite o sexo da pessoa:");

const pessoa = new Pessoa(nome, idade, altura, sexo);

console.log(pessoa1)


