const elementos = [
    {tag: 'p', texto: 'Frase 1'},
    {tag: 'div', texto: 'Frase 2'},
    {tag: 'footer', texto: 'Frase 3'},
    {tag: 'section', texto: 'Frase 4'},
]
/* 
function criaElemento(tag, texto) {
    const elemento = document.createElement(tag);
    elemento.innerHTML = texto;
    return elemento;
}

function mostrarElementos () {
    const container = document.querySelector('.container');
    elementos.forEach(item => {
        const elemento = criaElemento(item.tag, item.texto);
        container.appendChild(elemento);
    });

}

document.addEventListener('DOMContentLoaded', function() {
    mostrarElementos();
}); */


// Solução 1
/* const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i  < elementos.length; i++) {
    let { tag, texto } = elementos[i];
    let tagCriada = document.createElement(tag);
    tagCriada.innerHTML = texto;
    div.appendChild(tagCriada);
}
container.appendChild(div); */


// Solução 2 com InnerText, neste caso seria o ideal
/* const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i  < elementos.length; i++) {
    let { tag, texto } = elementos[i];
    let tagCriada = document.createElement(tag);
    tagCriada.innerText = texto;
    div.appendChild(tagCriada);
}
container.appendChild(div); */

const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i  < elementos.length; i++) {
    let { tag, texto } = elementos[i];
    let tagCriada = document.createElement(tag);
    let textoCriado = document.createTextNode(texto);
    tagCriada.appendChild(textoCriado);
    div.appendChild(tagCriada);
}
container.appendChild(div);