interface TipoPersona {
    nombre: string;
    edad: number;
}

let person: TipoPersona = {
    nombre: "David",
    edad: 22
};

function saludo(nombre: string, edad: number): string {
    return `Hola, ${nombre} Tienes ${edad} años.`;
}

console.log(saludo(person.nombre, person.edad));