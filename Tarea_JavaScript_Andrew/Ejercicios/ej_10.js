/* 10 Escribir una función llamada `numeroDeCaracteres` que reciba un
string y un caracter (un string de un caracter).
La función debe retornar el número de veces que aparece el caracter en el string. */

//Escribe tu respuesta aca:

function numeDeCaracteres(string, caracter) {
    let cantidad = 0;
    //Igual que el anterior, recorreremos el texto

    for (let i = 0; i < string.length; i++) {
        //Pero ahora comparamos con el 'caracter' que nos pasaron, no solo
        //con 'a'

        if (string[i] === caracter) {
            cantidad++;
        }
    }
    return cantidad;
}

//Codigo de prueba
console.log("---Ejercicio 10---");
console.log(numeDeCaracteres("Hola Mundo", "o")) // 2
console.log(numeDeCaracteres("MMMMM", "m")) // 0
console.log(numeDeCaracteres("eeee", "e")) // 4
