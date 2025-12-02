/* 
    Escreva uma função que recebe um número e retorne o seguinte:
    Número é divisível por 3 = Fizz
    Número é divisível por 5 = Buzz
    Número é divisível por 3 e 5 = FizzBuzz
    Número NÃO DIVISÍVEL POR 3 e 5 = Retorna o próprio número
    Checar se o número é realmente um número
    Use a função com números de 0 a 100
*/

// Usar random para gerar de números 0 a 100
// Usa o operador % para saber se é divisível ou não
// Verificar se a entrada é número 


const fizzOrBuzz = (x) => {
    if (typeof x !== 'number') return 'Não é um número!';
    if (x % 3 === 0 && x % 5 === 0) return 'FizzBuzz'; 
    else if (x % 3 === 0) return 'Fizz';
    else if (x % 5 === 0) return 'Buzz';
    else return x;

}

for (let y = 0; y <= 100; y++) {
    console.log(y, fizzOrBuzz(y));
}