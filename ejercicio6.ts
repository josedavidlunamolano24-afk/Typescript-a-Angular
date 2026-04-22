interface CuentaBancaria {
    nombre: string;
    saldo: number;
}

let usuario: CuentaBancaria = {
    nombre: "David",
    saldo: 1500
};

class Banco<T extends CuentaBancaria> {
    private saldo: number;

    constructor(private cuenta: T) {
        this.saldo = cuenta.saldo;
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`Depósito de ${monto} realizado. Tu nuevo saldo es de ${this.saldo}`);
    }

    retirar(monto: number): void {
        if (monto > this.saldo) {
            console.log(`Fondos insuficientes. Saldo actual: ${this.saldo}`);
        } else {
            this.saldo -= monto;
            console.log(`Retiro de ${monto} realizado. Tu nuevo saldo es de ${this.saldo}`);
        }
    }

    consultarSaldo(): number {
        console.log(`Saldo actual ${this.saldo}`);
        return this.saldo;
    }
}

let banco = new Banco(usuario);

banco.depositar(500);
banco.retirar(200);
banco.consultarSaldo();
