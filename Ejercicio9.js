const productos = [
    { nombre: "Laptop", precio: 1200, disponibilidad: true },
    { nombre: "Mouse Inalámbrico", precio: 25, disponibilidad: true },
    { nombre: "Teclado Mecánico", precio: 75, disponibilidad: false }
];

for (const producto of productos) {
    console.log(producto.nombre);
}