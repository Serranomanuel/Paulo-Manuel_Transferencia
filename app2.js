let inventario = new Array();
inventario = [
    {
    nombre: "almacen norte",
    teclados: "16",
    graficas: "9",
},
{
    nombre: "almacen sur",
    procesadores: "50",
    audifonos: "200"
},
{
    nombre: "almacen oriente",
    microfonos: "100",
    bocinas: "1000"
}
]

console.log(inventario);


for (const producto of inventario) {
    console.log(producto.nombre);
}
