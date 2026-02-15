/* 8 Escribir una función llamada `sumarRango` que reciba dos argumentos:
número inicial y número final.
La función debe retornar la suma de los números en ese rango (incluyéndolos).
**Nota:** puedes asumir que el número inicial va a ser menor
o igual que el número final. */

//Escribe aqui tu respuesta:

function sumarRango(inicial, final) {
    let sumaTotal = 0;
    //Aqui el ciclo empieza EN 'inicial' y termina EN ´final´(<=)
    //Porque la instruccion dice INCLUYENDOLOS

    for (let i = inicial; i <= final; i++) {
        sumaTotal = sumaTotal + i; //Vamos acumulando la suma
    }

return sumaTtotal;
}

//Codigo de prueba
console.log("---Ejercicio 8---");
console.log(sumarRango(0, 10)); // 55
console.log(sumarRango(12, 14)); // 39
console.log(sumarRango(5, 5)); // 0
