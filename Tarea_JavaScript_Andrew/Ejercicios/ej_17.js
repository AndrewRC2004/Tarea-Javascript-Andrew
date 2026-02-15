/* 17 Escribir una función llamada `capitalizar` que
reciba un string y capitalice la primera
letra **de cada palabra**:  */

//Escribe tu funcion aca:

function capitalizar(string) {
    if(string === "") {
        return "";
    }
    //Convertimos la frase en una lista de palabras separadas por espacio

    let palabra = string.split(" ");
    //Recorremos cada palabra

    for (let i = 0; i < palabras.length; i++) {
        //A cada palabra le aplicamos lo mismo que en el espacio anterior

        palabras[i] = palabras[i][0].toUpperCase() + palabras[i].slice(1);
    }
    //Unimos la lista de nuevo en un solo texto con espacios

    return palabras.join(" ");
}

//Codigo de prueba:

console.log("---Ejercicio 17---");
console.log(capitalizar("hola mundo")); // "Hola mundo"
console.log(capitalizar("make it real")); // "Make It Real"
console.log(capitalizar("")); // ""