/* 20  Escribir una función llamada `password` que reciba
un string y retorne un nuevo string realizando los
siguientes cambios:
* Las mayúsculas se reemplazan por minúsculas.
* Se eliminan los espacios en blanco.
* Reemplaza el caracter “a” por “4”.
* Reemplaza el caracter “e” por “3”.
* Reemplaza el caracter “i” por “1”.
* Reemplaza el carater “o” por “0”.  */

//Escribe tu funcion aca:

function password(string) {
    //Convertimos todo a minusculas primero

    let texto = string.toLowerCase();
    let resultado = ""; //Aqui iremos construyendo la nueva constraseña


//Recorremos letra por letra

for (let i = 0; i < texto.length; i ++) {
    let letra = texto[i];

    if (letra === " ") {
        continue; //Si es necesario, lo saltamos (No lo agregamos)
    } else if (letra === "a") {
        resultado += "4";
    } else if (letra === "e") {
        resultado += "3";
    } else if (letra === "i") {
        resultado += "1";
    } else if (letra === "o") {
        resultado += "0";
    } else {
        resultado += letra; //Sino es ningun espacial, se queda igual
    }
}
return resultado;
}

//Codigo de prueba:

console.log("---Ejercicio 20---");
console.log(password("hola")); // "h0l4"
console.log(password("esta es una prueba")); // "3st43sun4pru3b4"
console.log(password("")); // ""