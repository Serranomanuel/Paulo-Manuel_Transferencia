let verduras = new Array();
verduras = ["Zanahoria", "Tomate", "Cebolla cabezona", "Cebolla larga"];
console.log(verduras);
verduras.push("Cebolla en polvo");
console.log(verduras);
verduras.pop();
console.log(verduras);
verduras.unshift("Cebolla molida");
console.log(verduras);
verduras.shift();
console.log(verduras);
console.log(verduras.length);

for (let i = 0; i < verduras.length; i++){
    console.log(`La verdura ${verduras[i]} esta en la posicion ${[i]}`);
}

for (const alimentos of verduras) {
    console.log(alimentos);
}

// Para obtener los valores es mucho mas util el for..of pero Para
// hacer el recorrido y tener un indice como bandera es mas util el for normal