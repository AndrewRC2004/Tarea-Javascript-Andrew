/* 24 Escribir una función llamada `empiezanConA` que
reciba un arreglo de strings y retorne un nuevo arreglo
con todas las palabras que empiecen por "a" (mayúscula o
minúscula).  */

//Escribe tu funcion aqui

function empiezanConA(arreglo) {
    let palabrasConA = [];
    for (let i = 0; i < arreglo.legth; i ++) {
        let palabra = arreglo[i];
        //Convertimos la primera letra a minuscula para comparar facil
        
        if (palabra[0].toLowerCase() === 'a') {
            palabrasConA.push(palabra);
        }
    }
    return palabasConA;
}

//Codigo de prueba

console.log("--- Ejercicio 24 ---");
console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"])); // ["Alfa", "Arbol"]
console.log(empiezanConA(["beta", "delta", "gama"])); // []
console.log(empiezanConA([])); // []
