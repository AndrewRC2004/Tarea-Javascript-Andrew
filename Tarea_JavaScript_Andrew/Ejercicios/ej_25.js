/* 25 Escribir una función llamada `terminanConS` que
reciba un arreglo de strings y retorne un nuevo arreglo
con todas las palabras que terminan con "s" (mayúscula o
minúscula).  */

//Escribe tu funcion aqui

function terminosConS(arreglo) {
    let palabasConS = [];
    for (let i = 0; i < arreglo.length; i ++) {
        let palabra = arreglo[i];
        //Para ver la ultima letra usamos; Largo -1

        let ultimaLetra = palabra[palabra.length - 1];
        if (ultimaLetra.toLowerCase() === 's') {
            palabrasConS.push(palabra);
        }
    }
    return palabrasConS;
}

//Codigo de prueba

console.log("--- Ejercicio 25 ---");
console.log(terminosConS(["pruebas", "arroz", "arbol", "tokens"])); // ["pruebas", "tokens"]
console.log(terminosConS(["beta", "delta", "gama"])); // []
console.log(terminosConS([])); // []