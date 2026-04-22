let numeros: number[] = [2, 4, 6, 8];

interface suma<T> {
    datos: T[];
    suma: number;
}

function sumarArreglo<T extends number>(datos: T[]): suma<T> {
    let suma: number = 0;

    for (let i = 0; i < datos.length; i++) {
        suma += datos[i];
    }


    return {
        suma: suma
    } as suma<T>;
}

console.log(sumarArreglo(numeros));