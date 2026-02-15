/* 31 Escribir una función llamada `distancia` que reciba
dos strings y retorne el número de caracteres diferentes
(comparando posición por posición).
**Nota:** Puedes asumir que los strings siempre tienen la
misma longitud. Sin embargo, si quieres agregarle más
dificultad puedes pensar cómo solucionarlo si un string es
más largo que el otro (la diferencia entre las longitudes
agregaría al resultado).  */

//Escribe tu funcion aca

function distancia(str1, str2) {
    let diferencias = 0;
    //Como miden lo mismo, podemos usar el largo de cualquier

    for (let i = 0; i < str1.length; i++) {
        //Comparamos letra con letra en la misma posicion
        if(str1[i] !== str2[i]) {

        }
    }
    return disferencias;
}

//Codigo de prueba
console.log("--- Ejercicio 31 ---");
console.log(distancia("hola", "hola")); // 0
console.log(distancia("sol", "tol")); // 1
console.log(distancia("carro", "correr")); // 3

