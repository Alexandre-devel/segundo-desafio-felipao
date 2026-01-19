let nome = "Arima"
console.log("Bem vindo " + nome)


let quantidadeDeVitorias = 70
let quantidadeDeDerrotas = 2


vitoria(quantidadeDeVitorias , quantidadeDeDerrotas)

function vitoria(quantidadeDeVitorias, quantidadeDeDerrotas){
    let saldoDeVitorias = quantidadeDeVitorias - quantidadeDeDerrotas
    let seurank


if (quantidadeDeVitorias <= 10){
    seurank = "Ferro"

} else if (quantidadeDeVitorias <=20){
    seurank = "Bronze"

} else if (quantidadeDeVitorias <=50){
    seurank = "Prata"

} else if (quantidadeDeVitorias <=80){
    seurank = "Ouro"

} else if (quantidadeDeVitorias <=90){
    seurank = "Diamante"

} else if (quantidadeDeVitorias <=100){
    seurank = "Lendário"

} else if (quantidadeDeVitorias >=101){
    seurank = "Imortal"
}

//Poderia ser console.log ("O herói " + nome , "tem saldo de " + saldoDeVitorias , "Está no nível " + seurank)
console.log (`O herói ${nome}, tem saldo de ${saldoDeVitorias} vitórias, e está no nível ${seurank}.`)
}