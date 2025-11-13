let computador = new Object();
computador = {
    marca: "hp",
    ram: "16gb",
    almacenamiento: "1tera",
    procesador: "intel core i7"
};

const llaves = Object.keys(computador);
console.log(llaves);

const valores = Object.values(computador);
console.log(valores);


for (let i = 0; i < llaves.length; i++){
    console.log(`La llave es ${llaves[i]} y el valor es ${valores[i]}`)
};

// ¿Por qué un objeto representa mejor a ese elemento que un arreglo?
// porque un objeto nos permite tener una clave con una descripcion, y de ahi poder caracterizar cada elemento que respresenta nuestro objeto
