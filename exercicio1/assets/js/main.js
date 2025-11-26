const form = document.querySelector('#form');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const peso = Number(e.target.querySelector('#peso').value);
    const altura = Number(e.target.querySelector('#altura').value);
    
    if (!peso) {
        setResultado('Peso inválido', false);
        return;
    }

    if (!altura) {
        setResultado('Altura inválida', false);
        return;
    }

    const imc = getImc(peso, altura);
    const nivelImc = imcNivel(imc);
    
    const msg = `Seu IMC é ${imc} (${nivelImc}).`;

    setResultado(msg, true);
});


function getImc (peso, altura) {
    const imc = peso / (altura * altura);
    return imc.toFixed(2);
}

function imcNivel (imc) {
    const nivel = ['Abaixo do peso', 'Peso normal', 'Sobrepeso', 'Obesidade grau 1', 'Obesidade grau 2', 'Obesidade grau 3'];
    if (imc < 18.5) {
        return nivel[0];
    }
    
    if (imc >= 18.5 && imc <= 24.9) {
        return nivel[1];
    }
    if (imc >= 25 && imc <= 29.9) {
        return nivel[2];
    } 
    if (imc >= 30 && imc <= 34.9) {
        return nivel[3];
    }
    if (imc >= 35 && imc <= 39.9) {
        return nivel[4];
    }
    if (imc >= 40) {
        return nivel[5];
    }
}

function criaP () {
    const p = document.createElement('p');
    return p;
}

function setResultado(msg, isValid) {
    const resultado = document.querySelector('#show-result');
    resultado.innerHTML = '';

    if (isValid) {
        resultado.classList.add('paragrafo-resultado');
    } else {
        resultado.classList.add('bad');
    }
    const p = criaP();
    p.innerHTML = msg;
    resultado.appendChild(p);
};