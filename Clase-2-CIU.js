const menu = [
    { id: 1, nombre: "Capuccino 1", precio: 2500, categoria: "Bebida", aptoVegano: false },
    { id: 2, nombre: "Capuccino 2", precio: 3500, categoria: "Bebida", aptoVegano: false },
    { id: 3, nombre: "Capuccino 3", precio: 4500, categoria: "Bebida", aptoVegano: false },
    { id: 4, nombre: "Capuccino 4", precio: 5500, categoria: "Bebida", aptoVegano: false },
    { id: 5, nombre: "Capuccino 5", precio: 6500, categoria: "Bebida", aptoVegano: false },
    { id: 6, nombre: "Tostada 1", precio: 25000, categoria: "Comida", aptoVegano: true },
    { id: 7, nombre: "Tostada 2", precio: 35000, categoria: "Comida", aptoVegano: true },
    { id: 8, nombre: "Tostada 3", precio: 45000, categoria: "Comida", aptoVegano: true },
];

const carrito = [];


const mostrarMenu = () => {
    return menu.forEach(opcion => console.log(`Nombre ${opcion.nombre} Precio: ${opcion.precio}`));
};

const buscarProducto = () => {
    const valorABuscar = prompt("Ingresar: ");

    const valorEncontrado = menu.find(opcion => opcion.nombre === valorABuscar);

    return valorEncontrado ? console.log(`Precio: ${valorEncontrado.precio} Vegano: ${valorEncontrado.aptoVegano} `) : console.log("No existe.");
};

const filtrarCategoria = () => {
    const categoriaPedida = prompt("Ingresar categoría: ");

    const valoresFiltrados = menu.filter(opcion => opcion.categoria === categoriaPedida);

    return console.log(valoresFiltrados);
};

const agregarAlCarrito = () => {
    const valorAAgregar = prompt("Ingrese una opción: ")

    const valorEncontrado = menu.find(opcion => opcion.nombre === valorAAgregar);

    if (valorEncontrado) {
        carrito.push(valorEncontrado);

        alert(`${valorEncontrado.nombre} agregado!`);
    } else {
        alert(`La opción ingresada no está disponible`)
    }

};

const aplicarInflacion = () => {
    const menuInflado = menu.map(opcion => opcion.precio += (opcion.precio/100)*15);

    return menuInflado.forEach(opcion => console.log(opcion));
};

const cobrarTicket = () => {
    const suma = carrito.reduce((acumulador, opcion) => acumulador += opcion.precio, 0);

    console.log(carrito.forEach(opcion => console.log(`Nombre: ${opcion.nombre} Precio: ${opcion.precio}`)))
    
    return console.log(suma);
};

const verOpcionesVeganas = () => {
    for (opcion of menu) {
        if (opcion.aptoVegano === false) {
            continue;
        } else {
            console.log(opcion)
        }
    }
};

const contarCategorias = () => {
    const bebidas = menu.filter(opcion => opcion.categoria === "Bebida");
    const comidas = menu.filter(opcion => opcion.categoria === "Comida");

    return console.log(`Bebidas: ${bebidas.length} Comidas: ${comidas.length}`)
};