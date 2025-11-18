// O código abaixo é utilizado para selecionar a parte h1 do documento HTML
// let titulo = document.querySelector('h1');
// titulo.innerHTML = 'Jogo do número Secreto'; 
// //innerHTML = Dentro do HTML

// let paragrafo = document.querySelector('p');
// paragrafo.innerHTML = 'Escolha um Número Entre 1 e 10';

let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
 //Dessa forma todo lugar com (tag) será substituído por 'h1'
}

exibirMensagemInicial();


function verificarChute() {
    // Gera um novo número sempre que o botão for clicado
    let chute = document.querySelector('input').value 

   if (chute == numeroSecreto) {
    exibirTextoNaTela('h1', 'Acertou!');
    
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = `Parabéns! Você descobriu o número secreto com ${tentativas} ${palavraTentativa}.`;
    
    exibirTextoNaTela('p', mensagemTentativas);
document.getElementById('reiniciar').removeAttribute('disabled');

} else {
    if (chute > numeroSecreto) {
        exibirTextoNaTela('p', 'O número secreto é menor que o chute');
    } else {
        exibirTextoNaTela('p', 'O número secreto é maior que o chute');
    }
    tentativas++;
    limparCampo();
}
}

function gerarNumeroAleatorio() {
    let numeroEscolhido =  parseInt(Math.random() * numeroLimite + 1); //gera um número aleatório, na L1 
    let quantidadeDeElementosNalista = listaDeNumerosSorteados.length;


    if (quantidadeDeElementosNalista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) { 
        return gerarNumeroAleatorio();
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
}else{ return numeroEscolhido;

}
 }

function limparCampo() {
    chute  = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}