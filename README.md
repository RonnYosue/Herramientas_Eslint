# 📋 Ejemplo de ESLint - Evaluación de Calidad de Código

## 🎯 ¿Qué es ESLint?

**ESLint** es una herramienta de análisis estático de código para JavaScript que te ayuda a:
- ✅ Encontrar y corregir problemas en tu código
- ✅ Mantener un estilo consistente
- ✅ Detectar errores antes de ejecutar el código
- ✅ Mejorar la calidad y legibilidad del código

## 📦 Instalación

```bash
npm install
```

## 🚀 Cómo usar este ejemplo

### 1️⃣ Verificar problemas de código

```bash
npm run lint
```

Este comando analiza todos los archivos JavaScript y muestra los errores y advertencias encontrados.

### 2️⃣ Corregir problemas automáticamente

```bash
npm run lint:fix
```

ESLint intentará corregir automáticamente los problemas que pueda (como agregar puntos y coma, cambiar var por const, etc.).

## 🔍 Reglas configuradas en `.eslintrc.json`

```json
{
  "semi": ["error", "always"],           // ✅ Requiere punto y coma al final
  "eqeqeq": "error",                     // ✅ Usa === en lugar de ==
  "no-unused-vars": "error",             // ✅ No permite variables no usadas
  "no-var": "error",                     // ✅ Prohíbe usar 'var', usa 'let' o 'const'
  "prefer-const": "error"                // ✅ Usa 'const' si la variable no cambia
}
```

## 📂 Archivos del ejemplo

- **`index.js`** - Código con problemas intencionales (ANTES)
- **`index-correcto.js`** - Código corregido (DESPUÉS)
- **`.eslintrc.json`** - Configuración de ESLint
- **`package.json`** - Configuración del proyecto

## 🐛 Problemas que detecta este ejemplo

| # | Problema | Regla | Solución |
|---|----------|-------|----------|
| 1 | Uso de `var` | `no-var` | Cambiar a `const` o `let` |
| 2 | Variables no usadas | `no-unused-vars` | Eliminar la variable |
| 3 | Falta punto y coma | `semi` | Agregar `;` al final |
| 4 | Comparación débil `==` | `eqeqeq` | Usar `===` o `!==` |
| 5 | Debería ser `const` | `prefer-const` | Cambiar `let` a `const` |

## 📊 Niveles de severidad en ESLint

- **"off"** o **0**: Desactivada
- **"warn"** o **1**: Advertencia (no falla)
- **"error"** o **2**: Error (falla el proceso)

## 🎓 ¿Por qué es importante?

1. **Previene errores**: Detecta bugs antes de ejecutar el código
2. **Código limpio**: Mantiene un estilo consistente en todo el proyecto
3. **Mejores prácticas**: Te enseña a escribir mejor código
4. **Trabajo en equipo**: Todos siguen las mismas reglas
5. **Ahorra tiempo**: Detecta problemas automáticamente

## 💡 Ejemplo de ejecución

Cuando ejecutes `npm run lint`, verás algo como:

```
index.js
  6:1   error  Unexpected var, use let or const instead  no-var
  9:5   error  Unexpected var, use let or const instead  no-var
  12:14 error  Missing semicolon                          semi
  15:15 error  Expected '===' and instead saw '=='       eqeqeq
  18:41 error  Missing semicolon                          semi
  22:5  error  'message' is never reassigned. Use 'const' instead  prefer-const

✖ 6 problems (6 errors, 0 warnings)
```

## 🔧 Comandos útiles

```bash
# Analizar todo el proyecto
npm run lint

# Corregir automáticamente
npm run lint:fix

# Analizar un archivo específico
npx eslint index.js

# Ver versión de ESLint
npx eslint --version
```

## 📝 Conclusión

ESLint es una herramienta **esencial** para cualquier proyecto JavaScript porque:
- Mejora la calidad del código
- Reduce errores en producción
- Facilita el mantenimiento
- Estandariza el código del equipo

---

**¡Prueba ejecutando `npm run lint` para ver los problemas en `index.js`!**
