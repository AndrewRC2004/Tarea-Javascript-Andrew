/* 7 Escribir una función llamada `contarRango` que reciba dos números
y retorne cuántos números que hay entre ellos (excluyéndolos):
**Nota:** Utiliza un ciclo en tu solución. Puedes asumir que el primer
número va a ser menor que el segundo. */

//Escribe tu respuesta aca:

function contarRango(num1, num2) {
    let contador = 0;
    //Empezamos en num1 + 1 porque debemos EXCLUIR el primer numero
    //Terminamos antes de llegar a num2 (< num2) para EXCLUIR el segundo

    for (let i = num1; i < num2; i++) {
        contador++; //Sumamos 1 a la cuenta
    }
    return contador;
}

//Codigo de prueba
console.log("---Ejercicio 7---");
console.log(contarRango(1, 9)); // 7
console.log(contarRango(1332, 8743)); // 7410
console.log(contarRango(5, 6)); // 0