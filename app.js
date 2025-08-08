function sortear () {
    let quantidadeStr = document.getElementById('quantidade').value;
    let deStr = document.getElementById('de').value;
    let ateStr = document.getElementById('ate').value;
    
    if(quantidadeStr.trim() === '' || deStr.trim() === '' || ateStr.trim() === '') {
        alert('Todas caixas de texto precisam ser preenchidas');
        return;
    }
        
    let quantidade = parseInt(quantidadeStr);
    let de = parseInt(deStr);
    let ate = parseInt(ateStr);

        if(quantidade > (ate - de + 1)) {
            alert('A quantidade não pode ser maior que os números escolhidos.');
            quantidade = document.getElementById('quantidade').value = '';
            de = document.getElementById('de').value = '';
            ate = document.getElementById('ate').value = '';
            return;
    }
    
    
    let sorteados = [];
    let numero;
    
    for (let i = 0; i < quantidade; i++){
        numero = obterNumeroAleatorio(de, ate);
        
        while(sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        }
        
        sorteados.push(numero);
    }
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`
    alterarStatusBotaoReiniciar();
    alterarStatusBotaoSortear();
}

function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotaoReiniciar() {
    let botaoReiniciar = document.getElementById('btn-reiniciar');
    
    if(botaoReiniciar.classList.contains('container__botao-desabilitado')) {
        botaoReiniciar.classList.remove('container__botao-desabilitado');
        botaoReiniciar.classList.add('container__botao');
        botaoReiniciar.disabled = false;
    } else {
        botaoReiniciar.classList.remove('container__botao');
        botaoReiniciar.classList.add('container__botao-desabilitado');
        botaoReiniciar.disabled = true;
    }
    
}

function alterarStatusBotaoSortear () {
    let botaoSortear = document.getElementById('btn-sortear');

    if(botaoSortear.classList.contains('container__botao')) {
        botaoSortear.classList.remove('container__botao');
        botaoSortear.classList.add('container__botao-desabilitado');
        botaoSortear.disabled = true;
    } else {
        botaoSortear.classList.remove('container__botao-desabilitado');
        botaoSortear.classList.add('container__botao');
        botaoSortear.disabled = false;
    }
}

function reiniciar() {
    quantidade = document.getElementById('quantidade').value = '';
    de = document.getElementById('de').value = '';
    ate = document.getElementById('ate').value = '';
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>'
    alterarStatusBotaoReiniciar();
    alterarStatusBotaoSortear();
}