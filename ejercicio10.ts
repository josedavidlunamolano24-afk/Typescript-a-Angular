// Interface genérica
interface Respuesta<T> {
    data: T;
    status: string | number;
}

let respuestaTexto: Respuesta<string> = {
    data: "Operación exitosa",
    status: "holaaaa"
};

let respuestaNumero: Respuesta<number> = {
    data: 100,
    status: 200
};

console.log(respuestaTexto);
console.log(respuestaNumero);