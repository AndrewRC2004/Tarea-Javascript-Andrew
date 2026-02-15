/* 6. Escribir una función llamada `fizzBuzz` que reciba un número y
retorne un string de acuerdo a lo siguiente:
* "fizz" si el número es múltiplo de 3.
* "buzz" si el número es múltiplo de 5.
* "fizzbuzz" si el número es múltiplo tanto de 3 como de 5.
* Si no cumple ninguna de las condiciones anteriores debe retornar el mismo número. */

//Escribe tu respuesta aca:
function fizzBuzz(numero) {
    //Primero revisamos si es multiplo de AMBOS (3 Y 5)
    //Usamos el operador % (modulo) que nos da el resto de una division
    //Si el resto es 0, significa que es multiplo exacto.

    if (numero % 3 === 0 && numero % 5 === 0) {
        return "fizzbuzz";
    } else if (numero % 3 === 0) {
        return "fizz";
    } else if (numero % 5 === 0) {
        return "buzz";
    } else {
        return nuero;
    }
}

// Codigo de prueba
console.log("---- Ejercicio 5 ----");
console.log(fizzBuzz(6)); // "fiz"
console.log(fizzBuzz(20)); // "buzz"
console.log(fizzBuzz(30)); // "fizzbuzz"
console.log(fizzBuzz(8)); // 8
