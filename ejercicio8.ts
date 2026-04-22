let numer: number[] = [1, 2, 3, 4];
let palabras: string[] = ["hola", "ayuda"];

function obtenerUltimo<T>(arreglo: T[]): T {
    return arreglo[arreglo.length - 1];
}

console.log(obtenerUltimo(numer)); 
console.log(obtenerUltimo(palabras)); 