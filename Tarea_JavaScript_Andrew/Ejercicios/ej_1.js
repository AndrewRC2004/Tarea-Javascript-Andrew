/* Ejercicio 1: Escribir una función llamada `contrasenaValida` que
reciba un string y retorne `true` si
el string es igual a "2Fj(jjbFsuj" o "eoZiugBf&g9".
De lo contrario debe retornar `false`. */

//Escribe tu respuesta aca:
function contrasenaValida(password) {
    if (password === "2Fj(jjbFsuj" || password === "eoZiugBf&g9") {
        return true;
    }
    return false;
}

// Código de prueba
console.log("--- Ejercicio 1 ---");
console.log(contrasenaValida("2Fj(jjbFsuj")) // true
console.log(contrasenaValida("eoZiugBf&g9")) // true
console.log(contrasenaValida("hola")) // false
console.log(contrasenaValida(""))// false