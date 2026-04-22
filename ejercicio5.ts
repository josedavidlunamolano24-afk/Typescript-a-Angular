let empleado1 = {
    nombre: "Carlos",
    salario: 1500
};

interface Empleado {
    nombre: string;
    salario: number;
}

function evaluarSalario<T extends Empleado>(emp: T): string {
    if (emp.salario >= 2000) {
        return `Empleado ${emp.nombre} tienes un salario alto  de ${emp.salario}.`;
    } else {
        return `Empleado ${emp.nombre} tienes un salario bajo de ${emp.salario}.`;
    }
}
console.log(evaluarSalario({nombre: "Ana", salario: 2500}));

console.log(evaluarSalario({nombre: "Luis", salario: 1100}));