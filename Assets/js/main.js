// si se ejecuta el live server o en run > without debugging - evitar poner windows.alert()
// si lo ejecutas usando node, te dará error si o si el alert.
alert("Ingrese 3 números:");

let listNum = [];

for (let index = 0; index < 3; index++) {
    let count = index + 1;
    let num = parseFloat(prompt("Ingrese un número " + count + ":"));
    listNum.push(num);
}

// inicialización de la variable flag, para controlar el ciclo do-while.
let flag;

// ordenamiento de la lista usando el método de burbuja (bubble sort).
do {
    flag = false; // reiniciar el flag en cada iteración del ciclo

    for (let index = 1; index < listNum.length; index++) {
        if (listNum[index - 1] < listNum[index]) { // comparar elementos adyacentes y ordenar de mayor a menor

            let temp = listNum[index - 1]; // almacenar temporalmente el valor del elemento anterior
            listNum[index - 1] = listNum[index];
            listNum[index] = temp; // intercambiar los elementos si están en el orden incorrecto

            flag = true;
            /* marcar que se realizó un intercambio, lo que indica 
            que la lista aún no está ordenada mantiene el ciclo do-while activo para seguir ordenando */
        }
    }

} while (flag) {
    if (listNum[0] == listNum[listNum.length - 1]) {
        document.write("Los 3 números son iguales");
        /* si el primer elemento de la lista es igual al último elemento, 
        significa que todos los números ingresados son iguales, */
    } else {
        document.write(`
            El numero menor de la lista es 
            ${listNum[listNum.length - 1]} 
            y el mayor es ${listNum[0]}`);
        /* si no son iguales, se muestra el número menor (último elemento de la lista ordenada) y 
        el número mayor (primer elemento de la lista ordenada).*/
    }
}

console.log("Lista ordenada:", listNum);