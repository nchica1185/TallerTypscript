type TipoHabitacion = "economica" | "estandar" | "suite";

interface Reserva {
  tipo: TipoHabitacion;
  noches: number;
  total: number;
}

const precios = {
  economica: 80,
  estandar: 150,
  suite: 300
};

function calcularDescuento(noches: number): number {
  if (noches >= 11) return 0.15;
  if (noches >= 6) return 0.10;
  if (noches >= 3) return 0.05;
  return 0;
}

function crearReserva(tipo: TipoHabitacion, noches: number): Reserva {
  const descuento = calcularDescuento(noches);
  const total = precios[tipo] * noches * (1 - descuento);

  return { tipo, noches, total };
}

const reservas = [
  crearReserva("suite", 5),
  crearReserva("economica", 2)
];

const ingresos = reservas.reduce((acc, r) => acc + r.total, 0);
console.log("Ingresos hotel:", ingresos);