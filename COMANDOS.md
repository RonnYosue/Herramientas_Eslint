# 🚀 Guía de Comandos - ESLint desde CERO

## 📋 Comandos en Orden Cronológico

Sigue estos pasos **EN ORDEN** para demostrar ESLint desde el inicio:

---

## ✅ PASO 1: Verificar que estás en la carpeta correcta

```powershell
cd "c:\Users\User\Desktop\ULEAM\5to semestre\Arquitectura del Software\Herramientas"
```

**Qué hace:** Te posiciona en la carpeta del proyecto

---

## ✅ PASO 2: Verificar archivos del proyecto

```powershell
dir
```

**Qué hace:** Lista todos los archivos  
**Deberías ver:** `package.json`, `.eslintrc.json`, `index.js`, etc.

---

## ✅ PASO 3: Instalar dependencias (ESLint)

```powershell
npm install
```

**Qué hace:** Instala ESLint y todas las dependencias  
**Duración:** ~30 segundos  
**Resultado:** Se crea la carpeta `node_modules`

---

## ✅ PASO 4: Verificar que ESLint se instaló

```powershell
npx eslint --version
```

**Qué hace:** Muestra la versión de ESLint instalada  
**Resultado esperado:** `v8.57.1` o similar

---

## ✅ PASO 5: Analizar TODO el código (primera vez)

```powershell
npm run lint
```

**Qué hace:** ESLint analiza todos los archivos `.js`  
**Resultado:** Mostrará todos los errores encontrados (aproximadamente 18-20 errores)  
**Esto demuestra:** La capacidad de ESLint para DETECTAR problemas

**Salida esperada:**
```
index.js
   6:1   error  Unexpected var, use let or const instead
   9:5   error  'unused' is assigned a value but never used
  12:13  error  Missing semicolon
  ...
✖ 18 problems (18 errors, 0 warnings)
```

---

## ✅ PASO 6: Analizar solo index.js (más específico)

```powershell
npx eslint index.js
```

**Qué hace:** Analiza únicamente el archivo `index.js`  
**Resultado:** Muestra los mismos errores pero solo de ese archivo  
**Esto demuestra:** Puedes analizar archivos específicos

---

## ✅ PASO 7: Corregir automáticamente index.js

```powershell
npx eslint index.js --fix
```

**Qué hace:** ESLint corrige automáticamente lo que puede  
**Resultado:** 
- Cambia `var` → `const`
- Agrega puntos y coma `;`
- Cambia `let` → `const` donde corresponde
- Aún mostrará 6 errores que necesitan corrección manual

**Esto demuestra:** La capacidad de CORRECCIÓN AUTOMÁTICA (67% de problemas)

**Salida esperada:**
```
index.js
   9:7   error  'unused' is assigned a value but never used
  16:14  error  Expected '===' and instead saw '=='
  ...
✖ 6 problems (6 errors, 0 warnings)
```

---

## ✅ PASO 8: Ver el código corregido

```powershell
code index.js
```

**Qué hace:** Abre `index.js` en VS Code  
**Esto demuestra:** Los cambios que ESLint hizo automáticamente

---

## ✅ PASO 9: Comparar con el archivo original

```powershell
code index-con-problemas.js
```

**Qué hace:** Abre el archivo original (sin correcciones)  
**Esto demuestra:** El ANTES y DESPUÉS lado a lado

---

## ✅ PASO 10: Ver el código completamente corregido

```powershell
code index-correcto.js
```

**Qué hace:** Abre el archivo sin ningún error  
**Esto demuestra:** Cómo debería verse el código final

---

## ✅ PASO 11: Verificar que index-correcto.js no tiene errores

```powershell
npx eslint index-correcto.js
```

**Qué hace:** Analiza el archivo corregido  
**Resultado esperado:** ✅ Sin errores (sin salida)  
**Esto demuestra:** Un código de calidad pasa todas las validaciones

---

## ✅ PASO 12 (OPCIONAL): Intentar corregir todo automáticamente

```powershell
npm run lint:fix
```

**Qué hace:** Intenta corregir TODOS los archivos del proyecto  
**Resultado:** Corrige lo que puede, pero algunos errores permanecen  
**Esto demuestra:** Límites de la corrección automática

---

## 📊 Resumen de Comandos Principales

| # | Comando | Para qué sirve |
|---|---------|----------------|
| 1 | `npm install` | Instalar ESLint |
| 2 | `npm run lint` | Ver TODOS los problemas |
| 3 | `npx eslint archivo.js` | Ver problemas de UN archivo |
| 4 | `npx eslint archivo.js --fix` | Corregir UN archivo |
| 5 | `npm run lint:fix` | Corregir TODOS los archivos |

---

## 🎯 Flujo Recomendado para la Demostración

### **DEMOSTRACIÓN BÁSICA (5 minutos):**

```powershell
# 1. Posicionarse
cd "c:\Users\User\Desktop\ULEAM\5to semestre\Arquitectura del Software\Herramientas"

# 2. Mostrar problemas
npm run lint

# 3. Corregir automáticamente
npx eslint index.js --fix

# 4. Verificar que aún hay errores
npx eslint index.js

# 5. Mostrar código sin errores
npx eslint index-correcto.js
```

### **DEMOSTRACIÓN COMPLETA (10 minutos):**

```powershell
# 1. Instalación
npm install

# 2. Verificar instalación
npx eslint --version

# 3. Análisis completo
npm run lint

# 4. Análisis de un archivo
npx eslint index.js

# 5. Corrección automática
npx eslint index.js --fix

# 6. Ver errores restantes
npx eslint index.js

# 7. Comparar archivos
code index-con-problemas.js
code index.js
code index-correcto.js

# 8. Verificar archivo perfecto
npx eslint index-correcto.js
```

---

## ⚠️ Solución de Problemas

### Si te sale: "npm: command not found"
```powershell
# Verificar que Node.js está instalado
node --version
npm --version
```

### Si te sale: "eslint: command not found"
```powershell
# Reinstalar
npm install
```

### Si quieres empezar de nuevo
```powershell
# Borrar node_modules y reinstalar
Remove-Item -Recurse -Force node_modules
npm install
```

### Si quieres restaurar index.js original
```powershell
# Copiar el archivo de respaldo
Copy-Item "index-con-problemas.js" "index.js" -Force
```

---

## 💡 Comandos Útiles Adicionales

```powershell
# Ver ayuda de ESLint
npx eslint --help

# Ver solo las reglas configuradas
npx eslint --print-config .eslintrc.json

# Analizar con formato de salida específico
npx eslint index.js --format table

# Ignorar advertencias, solo errores
npx eslint index.js --quiet

# Generar reporte HTML
npx eslint index.js --format html -o reporte.html
```

---

## 🎓 Para la Presentación

### **Inicio:** Muestra el problema
```powershell
npm run lint  # Muchos errores ❌
```

### **Desarrollo:** Muestra la solución
```powershell
npx eslint index.js --fix  # Corrección automática ✨
```

### **Final:** Muestra el resultado
```powershell
npx eslint index-correcto.js  # Sin errores ✅
```

---

**🎉 ¡Con estos comandos puedes demostrar ESLint de principio a fin!**

---

_Última actualización: 10 de diciembre de 2025_
