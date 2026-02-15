/* 16 Escribir una función llamada `capitalizar` que
reciba un string y capitalice la primera
letra:  */

//Escribe tu funcion aca:

function capitalizar(string) {
    //Si el texto esta vacio, devolvemos vacio para que no marque error

    if (string === "") {
        return "";
    }
    //Agarramos la letra 0, la hacemos mayuscuma+ el resto de la palabra (desde la 1 en adelante)

    return string[0].toUpperCase() + string.slice(1);
}

//Codigo de prueba:

console.log("---Ejercicio 16---");
console.log(capitalizar("pedro")); // "Pedro"
console.log(capitalizar("hola mundo")); // "Hola mundo"
console.log(capitalizar("")); // ""