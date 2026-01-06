/*
1. Captura de elementos del DOM
*/
//const form = document.querySelector('#product-form');
const inptProductName = document.querySelector('#product-name');
const inptProductPrice = document.querySelector('#product-price');
const inptProductQuantity = document.querySelector('#product-quantity');

let btnGuardar = document.querySelector("#guardar")

let almacen = []

/*2. Eventos*/

btnGuardar.addEventListener("click", function(event) {
    event.preventDefault();

    let inptName = inptProductName.value;
    let inptPrice = Number(inptProductPrice.value);
    let inptQuantity = Number(inptProductQuantity.value);

    let producto = {
        nombre: inptName,
        precio: inptPrice,
        cantidad: inptQuantity
    }

    almacen.push(producto);
    
    //Guardando la informacion en el local storage

    localStorage.setItem("mini-bd", JSON.stringify(almacen));
})
