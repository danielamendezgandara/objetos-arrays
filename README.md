# 📚 Sistema de Gestión de Biblioteca — JavaScript ES6+

Este proyecto implementa un **sistema de gestión de biblioteca** con funcionalidades modernas de JavaScript, incluyendo:

- Búsquedas simples y avanzadas  
- Préstamo y devolución de libros  
- Estadísticas automáticas  
- Procesamiento con *destructuring*  
- Gestión de usuarios con historial de préstamos  
- Cálculo de multas  
- Reporte de popularidad de libros (global y por usuario)

---

## ▶️ Cómo ejecutar el proyecto

1. Verifica que Node.js esté instalado:

```bash
node -v
```

2. Ejecuta el proyecto en la terminal:

```bash
node biblioteca.js
```

El programa mostrará automáticamente:

- Libros disponibles  
- Préstamos y devoluciones  
- Estadísticas  
- Historial por usuario  
- Popularidad global de libros  
- Resultados de búsquedas  

---

# 📘 Base de datos de libros

Los libros están almacenados en un arreglo de objetos como:

```js
const libros = [
  { id: 1, titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", genero: "Programación", disponible: true },
  ...
];
```

---

# 🏛️ Funcionalidades del sistema de biblioteca

## 🔍 Búsqueda de libros

### ✔ Búsqueda por texto (título o autor)
```js
biblioteca.buscar("JavaScript");
```

### ✔ Búsqueda por criterios múltiples
```js
biblioteca.buscarPorCriterios({ genero: "Ficción" });
```

---

## 📦 Libros disponibles

```js
biblioteca.obtenerDisponibles();
```

---

## 🔐 Préstamo y devolución de libros

### ✔ Prestar
```js
biblioteca.prestar(id);
```

### ✔ Devolver
```js
biblioteca.devolver(id);
```

---

## 📊 Estadísticas generales

Incluye conteos por categoría y por disponibilidad:

```js
biblioteca.obtenerEstadisticas();
```

---

# 👥 Sistema de Usuarios

El constructor `Usuario` gestiona:

- Datos personales  
- Dirección  
- Historial de préstamos  
- Fechas de préstamo/devolución  
- Multas  
- Popularidad por usuario  

---

## 📚 Registrar préstamo a usuario

```js
usuario.ingresarLibro(libro);
```

---

## 🔄 Registrar devolución

```js
usuario.marcarDevuelto("1984");
```

---

## 💸 Cálculo de multas

### ✔ Multa por libro
```js
usuario.calcularMultaLibro("Clean Code");
```

### ✔ Multa total
```js
usuario.calcularMultaTotal();
```

---

## 📖 Historial completo

```js
usuario.mostrarHistorial();
```

---

## 📌 Libros prestados actualmente

```js
usuario.obtenerLibrosPrestados();
```

---

# 🌍 Popularidad Global de Libros

Analiza todos los usuarios del sistema:

```js
reportePopularidadGlobal(usuarios);
```

Salida ejemplo:

```
📊 Reporte de popularidad GLOBAL:
- JavaScript: The Good Parts: 3 préstamos
- The Pragmatic Programmer: 2 préstamos
```

---

# 🧡 Autora

Proyecto desarrollado por **Daniela Méndez**, aplicando técnicas avanzadas de JavaScript ES6+ para simular un sistema completo de gestión de biblioteca.

