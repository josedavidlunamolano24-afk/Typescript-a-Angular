interface Producto {
    nombre: string;
    precio: number;
}

let producto1: Producto = {
    nombre: "termo",
    precio: 100
};

function productoInfo<T extends Producto>(producto: T): string | number {
    if (producto.precio > 50) {
        return `El producto ${producto.nombre} es caro con un precio de ${producto.precio}.`;
    } else {
        return `no hay productos de ese valor.`;
    }  
}

console.log(productoInfo({nombre: "cuchara", precio: 10}));
console.log(productoInfo({nombre: "termo", precio: 110}));
