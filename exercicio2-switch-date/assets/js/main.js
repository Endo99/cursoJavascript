document.addEventListener('DOMContentLoaded', function() {
    getDay();
});

function newLine() {
    const newParagraph = document.createElement('p');
    return newParagraph;
}

function getDay() {
    const p = newLine();
    const today = new Date();
    console.log(today);
    let dayOfWeek = today.getDay() + 1; // dia da semana
    console.log(dayOfWeek);
    const dayWeek = verifyDayWeek(dayOfWeek);
    console.log(dayWeek);
    let day = today.getDate(); // dia do mês
    console.log(day);
    let month = today.getMonth() + 1; // mês
    console.log(month);
    let year = today.getFullYear(); // ano
    console.log(year);
    let hours = today.getHours(); // horas
    console.log(hours);
    let minutes = today.getMinutes().toString().padStart(2, '0'); // minutos
    console.log(minutes);

    p.innerHTML = ' ';
    p.classList.add('date');
    p.innerHTML = `${dayWeek}, ${day} de  ${getMonthName(month)} de ${year} ${hours}:${minutes}`;
    document.querySelector('h1').appendChild(p);

}

function verifyDayWeek(day) {
    switch(day) {
        case 1:
        return 'Segunda-feira';
        case 2:
        return 'Terça-feira';
        case 3:
        return 'Quarta-feira';
        case 4:
        return 'Quinta-feira';
        case 5:
        return 'Sexta-feira';
        case 6:
        return 'Sábado';
        case 7:
        return 'Domingo';
    }
}

function getMonthName(month) {
    switch(month) {
        case 1:
        return 'Janeiro';
        case 2:
        return 'Fevereiro';
        case 3:
        return 'Março';
        case 4:
        return 'Abril';
        case 5:
        return 'Maio';
        case 6:
        return 'Junho';
        case 7:
        return 'Julho';
        case 8:
        return 'Agosto';
        case 9:
        return 'Setembro';
        case 10:
        return 'Outubro';
        case 11:
        return 'Novembro';
        case 12:
        return 'Dezembro';
    }
}