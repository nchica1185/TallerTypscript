interface Pelicula {
  id: number;
  titulo: string;
  capacidad: number;
}

interface Venta {
  peliculaId: number;
  cantidad: number;
}

const peliculas: Pelicula[] = [
  { id: 1, titulo: "Avengers", capacidad: 100 },
  { id: 2, titulo: "Batman", capacidad: 100 }
];

let ventas: Venta[] = [];

function vender(peliculaId: number, cantidad: number) {
  const pelicula = peliculas.find(p => p.id === peliculaId);
  if (!pelicula) return console.log("No existe");

  const vendidas = ventas
    .filter(v => v.peliculaId === peliculaId)
    .reduce((acc, v) => acc + v.cantidad, 0);

  if (vendidas + cantidad > pelicula.capacidad) {
    return console.log("Sin asientos");
  }

  ventas.push({ peliculaId, cantidad });
}

vender(1, 50);
vender(1, 40);

console.log("Ventas:", ventas);