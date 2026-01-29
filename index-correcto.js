// ============================================
// CÓDIGO CORREGIDO - Sin problemas de ESLint
// ============================================

// ✅ CORRECCIÓN 1: Usar 'const' porque no cambia
const name = "Ronn";

// ✅ CORRECCIÓN 2: Variable eliminada (no se usaba)
// var unused = 42; // ELIMINADA

// ✅ CORRECCIÓN 4: Comparación estricta (===)
function greet(person) {
  if (person === null) {
    console.log("No hay persona");
  }
  console.log("Hola " + name);  // ✅ CORRECCIÓN 5: Punto y coma agregado
}

// ✅ CORRECCIÓN 6: Cambiar 'let' a 'const' porque no cambia
const message = "Bienvenido al sistema";

function calculate(a, b) {
  // ✅ CORRECCIÓN 8: Comparación estricta (===)
  if (a === "10") {
    console.log("Es igual a diez como string");
  }
  
  return a * b;  // ✅ CORRECCIÓN 9: Punto y coma agregado
}

// Llamadas de prueba
greet(null);
calculate(5, 10);
console.log(message);
