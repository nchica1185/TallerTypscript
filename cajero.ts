interface Transaccion {
  id: number;
  tipo: "deposito" | "retiro";
  monto: number;
  fecha: Date;
  saldo: number;
}

interface Cuenta {
  titular: string;
  saldo: number;
  historial: Transaccion[];
}

let cuenta: Cuenta = {
  titular: "Nicolas",
  saldo: 1000,
  historial: []
};

let id = 1;

function depositar(monto: number) {
  if (monto <= 0) return console.log("Monto inválido");

  cuenta.saldo += monto;

  cuenta.historial.push({
    id: id++,
    tipo: "deposito",
    monto,
    fecha: new Date(),
    saldo: cuenta.saldo
  });
}

function retirar(monto: number) {
  if (monto > cuenta.saldo) return console.log("Fondos insuficientes");

  cuenta.saldo -= monto;

  cuenta.historial.push({
    id: id++,
    tipo: "retiro",
    monto,
    fecha: new Date(),
    saldo: cuenta.saldo
  });
}

// uso
depositar(500);
retirar(200);

// reportes
const totalDepositos = cuenta.historial
  .filter(t => t.tipo === "deposito")
  .reduce((acc, t) => acc + t.monto, 0);

console.log("Total depositado:", totalDepositos);
