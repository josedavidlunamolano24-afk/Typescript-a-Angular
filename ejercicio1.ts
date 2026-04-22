type TipoDato = number | string;

interface Resultado<T> {
    valor: T;
    resultado: T;
}

function procesarDato<T extends TipoDato>(valor: T): Resultado<T> {
    let resultado: T;
    try {
        if (typeof valor === "number") {
            resultado = (valor * 2) as T;
        } else {
            resultado = (valor.toUpperCase()) as T;
        }
    } catch (error) {
        console.log("Error:", error);
        resultado = valor;
    }

    return {
        valor: valor,
        resultado: resultado
    };
}

console.log(procesarDato(5));
console.log(procesarDato("hola"));