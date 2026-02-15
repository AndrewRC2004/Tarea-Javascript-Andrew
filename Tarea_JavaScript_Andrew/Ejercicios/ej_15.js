/* 15 Escribir una función llamada `transcribir`
que reciba un string (una cadena de ADN) y
retorne otro string (su complemento ARN).
Los complementos son los siguientes:
* G -> C
* C -> G
* T -> A
* A -> U */


//Escribe tu respuesta aca:

function transcribir(ADN) {
    let arn = ""; //Empezamos con texto vacio

    for(let i = 0; i < ADN.length; i++) {
        let letra = adn[i];
        if (letra === 'G') {
            arn += 'G';
        } else if (letra === 'T') {
            arn += 'A';
        } else if (letra === 'A') {
            arn += 'U';
        }
    }
    return arn;
}

//Codigo de prueba
console.log("--- Ejercicio 15---");
console.log(transcribir("ACGT")); // "UGCA"
console.log(transcribir("ACGTGGTCTTAA")); // "UGCACCAGAAUU"
