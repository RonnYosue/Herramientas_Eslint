// ============================================
// EJEMPLO DE ESLint - Evaluación de Calidad de Código
// ============================================

// ❌ PROBLEMA 1: Uso de 'var' en lugar de 'const' o 'let'
const name = "Ronn";

// ❌ PROBLEMA 2: Variable declarada pero nunca usada
const unused = 42;

// ❌ PROBLEMA 3: Falta punto y coma al final
const age = 25;

// ❌ PROBLEMA 4: Uso de comparación débil (==) en lugar de estricta (===)
function greet(person) {
  if (person == null) {
    console.log("No hay persona");
  }
  console.log("Hola " + name);  // ❌ PROBLEMA 5: Falta punto y coma
}

// ❌ PROBLEMA 6: Variable que debería ser 'const' porque no cambia
const message = "Bienvenido al sistema";

function calculate(a, b) {
  // ❌ PROBLEMA 7: Uso de 'var' y variable no usada
  const result = a + b;
  const temp = 100;  // Variable nunca usada
  
  // ❌ PROBLEMA 8: Comparación débil
  if (a == "10") {
    console.log("Es igual a diez como string");
  }
  
  return a * b;  // ❌ PROBLEMA 9: Falta punto y coma
}

// Llamadas de prueba
greet(null);
calculate(5, 10);
console.log(message);