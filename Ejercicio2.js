// 2. Inventario de frutas: Dado el arreglo ["Manzana", "Pera", "Uva"], agregue “Banano”
// al inicio, retire el último elemento y muestre el arreglo final. Luego recórralo
// utilizando for...of.

const frutas = ["Manzana", "Pera", "Uva"];

console.log(frutas);

frutas.unshift("banano")
frutas.pop()
console.log(frutas);


for (const fruta of frutas) {
    console.log(fruta);
    
}