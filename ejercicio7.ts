// Interface Empleado
interface Empleado {
    nombre: string;
    salario: number;
}

// Interface Empresa
interface Empresa<B> {
    empleados: B[];
}

// Variables
let empresa: Empresa<Empleado> = {
    empleados: [
        { nombre: "Juanita", salario: 1000 },
        { nombre: "Ana Maris", salario: 2000 },
        { nombre: "Luisa", salario: 1500 }
    ]
};

// Función genérica
function mostrarEmpleados<B extends Empleado>(empresa: Empresa<B>): void {
    for (let i = 0; i < empresa.empleados.length; i++) {
        console.log(empresa.empleados[i].nombre);
    }
}

mostrarEmpleados(empresa);