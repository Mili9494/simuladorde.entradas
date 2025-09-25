// script.js - Simulador de Entradas 

// Declaraciones (variables, constantes, arrays) 
const TIPO_ENTRADAS = [
  { id: 1, nombre: "General", precio: 500 },
  { id: 2, nombre: "VIP", precio: 1200 }
];

let carrito = []; // array que guardará los items comprados

// Función 1: pedirDatos() entrada de datos (prompt/confirm) 
// Devuelve un objeto con la selección del usuario o  si cancela
function pedirDatos() {
  // Pedimos nombre
  const nombre = prompt("Ingrese su nombre:");

  if (!nombre) { // si presionó cancelar o no escribió nada
    alert("Operación cancelada. No se ingresó nombre.");
  }

  // Mostramos las opciones en la consola 
  console.log("Tipos de entrada disponibles:");
  for (let i = 0; i < TIPO_ENTRADAS.length; i++) {
    console.log((i+1) + ". " + TIPO_ENTRADAS[i].nombre + " - $" + TIPO_ENTRADAS[i].precio);
  }

  // Pedimos tipo 
  const tipoStr = prompt("Elija el número del tipo de entrada (1 = General, 2 = VIP):");
  const tipoIdx = parseInt(tipoStr) - 1;

  if (isNaN(tipoIdx) || tipoIdx < 0 || tipoIdx >= TIPO_ENTRADAS.length) {
    alert("Tipo de entrada inválido. Se canceló la operación.");
    return null;
  }

  // Pedimos cantidad
  const cantidadStr = prompt("¿Cuántas entradas querés comprar?");
  const cantidad = parseInt(cantidadStr);
  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Cantidad inválida. Se canceló la operación.");
    return null;
  }

  // Confirmación final
  const confirmar = confirm(
    "Confirmás la compra?\n" +
    "Nombre: " + nombre + "\n" +
    "Tipo: " + TIPO_ENTRADAS[tipoIdx].nombre + "\n" +
    "Cantidad: " + cantidad
  );
  if (!confirmar) {
    alert("Compra cancelada por el usuario.");
    return null;
  }

  // Devolvemos un objeto con los datos
  return {
    nombre: nombre,
    tipoSeleccionado: TIPO_ENTRADAS[tipoIdx],
    cantidad: cantidad
  };
}

// Función 2: procesarCompra(datos) 
function procesarCompra(datos) {
  if (!datos) return null; // control por si se canceló antes

  // Calculamos subtotal
  const subtotal = datos.tipoSeleccionado.precio * datos.cantidad;

  // Ejemplo de condicional: descuento por cantidad
  let descuento = 0;
  if (datos.cantidad >= 4) { // si compra 4 o más, 10% de descuento
    descuento = subtotal * 0.10;
  }

  // Creamos un objeto resumen y lo agregamos al carrito
  const resumen = {
    nombre: datos.nombre,
    tipo: datos.tipoSeleccionado.nombre,
    precioUnitario: datos.tipoSeleccionado.precio,
    cantidad: datos.cantidad,
    subtotal: subtotal,
    descuento: descuento,
    total: subtotal - descuento
  };

  carrito.push(resumen);

  return resumen;
}

// Función 3: mostrarResultados(resumen) -> salida (consola y alert)
function mostrarResultados(resumen) {
  if (!resumen) return;

  // Mostramos un resumen detallado en la Consola (consola para interacción principal)
  console.log("=== Resumen de la compra ===");
  console.log("Cliente: " + resumen.nombre);
  console.log("Tipo: " + resumen.tipo);
  console.log("Precio unitario: $" + resumen.precioUnitario);
  console.log("Cantidad: " + resumen.cantidad);
  console.log("Subtotal: $" + resumen.subtotal);
  console.log("Descuento: $" + resumen.descuento);
  console.log("Total a pagar: $" + resumen.total);

  // Mostramos un alert más simple (cadena con saltos de línea)
  alert(
    "Compra confirmada ✅\n" +
    "Cliente: " + resumen.nombre + "\n" +
    "Tipo: " + resumen.tipo + " - Cantidad: " + resumen.cantidad + "\n" +
    "Total: $" + resumen.total + "\n\n" +
    "Revisá la consola para ver el detalle."
  );
}

// Función principal que orquesta todo 
// Llama a pedirDatos(), procesarCompra() y mostrarResultados()
function ejecutarSimulador() {
  const datos = pedirDatos();         // ENTRADA
  const resumen = procesarCompra(datos); // PROCESAMIENTO
  mostrarResultados(resumen);        // SALIDA

  // Si querés ver todo el carrito acumulado:
  console.log("Carrito completo:", carrito);
}

// Ejecutamos el simulador automáticamente al cargar la página
ejecutarSimulador();