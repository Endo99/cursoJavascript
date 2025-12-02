const paragrafos = document.querySelector('.paragrafos');

const ps = paragrafos.querySelectorAll('p');

const styleBody = getComputedStyle(document.body);

const colorBackground = styleBody.backgroundColor;

const container = document.querySelector('.container');


for (let p of ps) {
    p.style.backgroundColor = colorBackground;
}