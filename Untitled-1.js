// Prueba de ejecución para Burger Paradise
const precioHamburguesa = 25000;
const descuentoDia = 10; // 10% de descuento

const totalConDescuento = aplicarDescuento(precioHamburguesa, descuentoDia);

console.log(`Precio Original: $${precioHamburguesa}`);
console.log(`Descuento: ${descuentoDia}%`);
console.log(`Total a Pagar: $${totalConDescuento}`);