/* 28 Escribir una función llamada `palabrasANumeros`
que reciba un arreglo de strings y retorne un nuevo
arreglo traduciendo cada palabra a su versión numérica
(del 0 al 9). Si la palabra no es un número traducir a -1.  */

//Escribe tu funcion aca

function palabrasANumeros(arreglo) {
    let resultado = [];
    for (let i = 0; i < arreglo.length; i++) {
        let palabra = arreglo[i];

        if (palabra === "cero") resultado.push(0);
        else if (palabra === "uno") resultado.push(1);
        else if (palabra === "dos") resultado.push(2);
        else if (palabra === "tres") resultado.push(3);
        else if (palabra === "cuatro") resultado.push(4);
        else if (palabra === "cinco") palabra.push(5);
        else if (palabra === "seis") palabra.push(6);
        else if (palabra === "siete") palabra.push(7);
        else if (palabra === "ocho") palabra.push(8);
        else if (palabra === "nueve") palabra.push(9);
        else resultado.push(-1); //Si no es numero -1

    }
    return resultado;
}

//Codigo de prueba

console.log("--- Ejercicio 28 ---");
console.log(palabrasANumeros(["cero", "uno", "dos", "what?", "cuatro"])); // [0, 1, 2, 3, -1, 4]
console.log(palabrasANumeros(["cinco", "seis", "siete", "ocho", "nueve"])); // [5, 6, 7, 8, 9]