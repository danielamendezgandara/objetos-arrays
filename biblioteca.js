console.log("=== SISTEMA DE GESTIÓN DE BIBLIOTECA ===\n");

// Base de datos de libros
const libros = [
  { id: 1, titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", genero: "Programación", disponible: true },
  { id: 2, titulo: "Clean Code", autor: "Robert C. Martin", genero: "Programación", disponible: false },
  { id: 3, titulo: "The Pragmatic Programmer", autor: "Andrew Hunt", genero: "Programación", disponible: true },
  { id: 4, titulo: "1984", autor: "George Orwell", genero: "Ficción", disponible: true },
  { id: 5, titulo: "To Kill a Mockingbird", autor: "Harper Lee", genero: "Ficción", disponible: false }
];

// Sistema de gestión
const biblioteca = {
  // Obtener libros disponibles
  obtenerDisponibles() {
    return libros.filter(libro => libro.disponible);
  },

  // Buscar libros por título o autor
  buscar(criterio) {
    const termino = criterio.toLowerCase();
    return libros.filter(libro =>
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino)
    );
  },

  // Buscar avanzada por múltiples criterios
  buscarPorCriterios(criterio) {
    const termino = criterio.toLowerCase();
    return libros.filter(libro =>
      Object.keys(termino).every(key => libro[key] === termino[key])
    );
  },

  // Prestar libro
  prestar(id) {
    const libro = libros.find(l => l.id === id);
    if (!libro) return { exito: false, mensaje: "Libro no encontrado" };
    if (!libro.disponible) return { exito: false, mensaje: "Libro no disponible" };

    libro.disponible = false;
    return { exito: true, mensaje: `Libro "${libro.titulo}" prestado exitosamente` };
  },

  // Devolver libro
  devolver(id) {
    const libro = libros.find(l => l.id === id);
    if (!libro) return { exito: false, mensaje: "Libro no encontrado" };
    if (libro.disponible) return { exito: false, mensaje: "Este libro ya está disponible" };

    libro.disponible = true;
    return { exito: true, mensaje: `Libro "${libro.titulo}" devuelto exitosamente` };
  },

  // Estadísticas
  obtenerEstadisticas() {
    const total = libros.length;
    const disponibles = libros.filter(l => l.disponible).length;
    const prestados = total - disponibles;

    // Agrupar por género usando reduce
    const porGenero = libros.reduce((acc, libro) => {
      acc[libro.genero] = (acc[libro.genero] || 0) + 1;
      return acc;
    }, {});

    return { total, disponibles, prestados, porGenero };
  }
};

// Demostraciones prácticas
console.log("📚 LIBROS DISPONIBLES:");
biblioteca.obtenerDisponibles().forEach(({ titulo, autor }) => {
  console.log(`- "${titulo}" por ${autor}`);
});

console.log("\n🔍 BÚSQUEDA 'JavaScript':");
biblioteca.buscar("JavaScript").forEach(({ titulo, autor }) => {
  console.log(`- "${titulo}" por ${autor}`);
});

console.log("\n📊 ESTADÍSTICAS:");
const stats = biblioteca.obtenerEstadisticas();
console.log(`Total de libros: ${stats.total}`);
console.log(`Disponibles: ${stats.disponibles}`);
console.log(`Prestados: ${stats.prestados}`);
console.log("Por género:", stats.porGenero);

console.log("\n📖 OPERACIONES DE PRÉSTAMO:");
console.log(biblioteca.prestar(1).mensaje);
console.log(biblioteca.prestar(1).mensaje); // Intento fallido
console.log(biblioteca.devolver(1).mensaje);

console.log("\n=== DEMOSTRACIÓN DE DESTRUCTURING ===\n");

// Función que usa destructuring extensivamente
function procesarPrestamo({ id, titulo, autor, disponible }) {
  if (!disponible) {
    return `❌ "${titulo}" no está disponible`;
  }

  const resultado = biblioteca.prestar(id);
  return resultado.exito ? `✅ ${resultado.mensaje}` : `❌ ${resultado.mensaje}`;
}

// Procesar múltiples libros con destructuring
const librosParaProcesar = [
  { id: 1, titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", disponible: true },
  { id: 4, titulo: "1984", autor: "George Orwell", disponible: true }
];

librosParaProcesar.forEach(libro => {
  console.log(procesarPrestamo(libro));
});

// Destructuring en bucles
console.log("\n📋 LISTADO DE LIBROS CON DESTRUCTURING:");
for (const { titulo, autor, genero, disponible } of libros) {
  const estado = disponible ? "✅ Disponible" : "❌ Prestado";
  console.log(`${titulo} - ${autor} (${genero}) ${estado}`);
}

// Estadísticas avanzadas usando métodos modernos
console.log("\n🎯 ANÁLISIS AVANZADO:");
const librosPorGenero = libros.reduce((acc, { genero, disponible }) => {
  if (!acc[genero]) acc[genero] = { total: 0, disponibles: 0 };
  acc[genero].total++;
  if (disponible) acc[genero].disponibles++;
  return acc;
}, {});

Object.entries(librosPorGenero).forEach(([genero, stats]) => {
  console.log(`${genero}: ${stats.disponibles}/${stats.total} disponibles`);
});

// Sistema de usuarios con historial de préstamos
function Usuario(usuario) {
  const {nombre,edad,email,direccion} = usuario;

  this.nombre    = nombre;
  this.edad      = edad;
  this.email     = email;
  this.direccion = direccion;
  this.libros    = []  // Historial de préstramos
}

// Agregar libro al historial (préstamo)
Usuario.prototype.ingresarLibro = function (titulo) {
  const libro = {
    titulo,
    fechaPrestamo: new Date(),
    devuelto: false
  };

  this.libros.push(libro);
  console.log(`📚 Libro prestado a ${this.nombre}: ${titulo}`);
};

// Sistema de usuarios con historial de préstamos

// Constructor de Usuario
function Usuario(usuario) {
  const { nombre, edad, email, direccion } = usuario;

  this.nombre    = nombre;
  this.edad      = edad;
  this.email     = email;
  this.direccion = direccion;
  this.libros    = []; // historial de préstamos
}

// Agregar libro al historial (préstamo)
Usuario.prototype.ingresarLibro = function (libro) {
  const prestamo = {
    ...libro,                       // copiamos los datos del libro
    fechaPrestamo: new Date(),
    devuelto: false
  };

  this.libros.push(prestamo);
  console.log(`📚 Libro prestado a ${this.nombre}: ${libro.titulo}`);
};

// Marcar un libro como devuelto
Usuario.prototype.marcarDevuelto = function (titulo) {
  const libro = this.libros.find(
    l => l.titulo === titulo && !l.devuelto
  );

  if (libro) {
    libro.devuelto = true;
    libro.fechaDevolucion = new Date();
    console.log(`✅ Libro devuelto por ${this.nombre}: ${titulo}`);
  } else {
    console.log(`❌ No se encontró préstamo activo para: ${titulo}`);
  }
};

// Multa por libro
Usuario.prototype.calcularMultaLibro = function (titulo, diasPermitidos = 7, multaPorDia = 500) {
  const libro = this.libros.find(l => l.titulo === titulo);

  if (!libro) {
    console.log(`❌ No se encontró el libro: ${titulo}`);
    return 0;
  }

  const fechaFin = libro.fechaDevolucion ? libro.fechaDevolucion : new Date();

  const msPorDia = 1000 * 60 * 60 * 24;
  const diffMs   = fechaFin - libro.fechaPrestamo;
  const diasTranscurridos = Math.floor(diffMs / msPorDia);

  const diasRetraso = diasTranscurridos - diasPermitidos;

  if (diasRetraso > 0) {
    const multa = diasRetraso * multaPorDia;
    console.log(`⏰ Multa para "${libro.titulo}": ${multa} (días de retraso: ${diasRetraso})`);
    return multa;
  } else {
    console.log(`✅ "${libro.titulo}" no tiene multa.`);
    return 0;
  }
};

// Multa total de todos los libros
Usuario.prototype.calcularMultaTotal = function (diasPermitidos = 7, multaPorDia = 500) {
  const msPorDia = 1000 * 60 * 60 * 24;

  const totalMulta = this.libros.reduce((acc, libro) => {
    const fechaFin = libro.fechaDevolucion ? libro.fechaDevolucion : new Date();
    const diffMs   = fechaFin - libro.fechaPrestamo;
    const diasTranscurridos = Math.floor(diffMs / msPorDia);
    const diasRetraso = diasTranscurridos - diasPermitidos;

    if (diasRetraso > 0) {
      acc += diasRetraso * multaPorDia;
    }

    return acc;
  }, 0);

  console.log(`💰 Multa total de ${this.nombre}: ${totalMulta}`);
  return totalMulta;
};

// Historial completo
Usuario.prototype.mostrarHistorial = function () {
  console.log(`\n📖 Historial de préstamos de ${this.nombre}:`);

  if (this.libros.length === 0) {
    console.log("No tiene libros en el historial.");
    return;
  }

  this.libros.forEach(l => {
    const estado = l.devuelto ? "✅ Devuelto" : "⏳ Prestado";
    console.log(`- ${l.titulo} | ${estado} | Fecha: ${l.fechaPrestamo.toLocaleString()}`);
  });
};

// Libros actualmente prestados
Usuario.prototype.obtenerLibrosPrestados = function () {
  return this.libros.filter(l => !l.devuelto);
};

// Reporte de popularidad de libros
function reportePopularidadGlobal(usuarios) {
  // 1. Juntar todos los préstamos de todos los usuarios
  const todosLosPrestamos = usuarios.flatMap(u => u.libros);

  // 2. Contar préstamos por título
  const conteo = todosLosPrestamos.reduce((acc, { titulo }) => {
    acc[titulo] = (acc[titulo] || 0) + 1;
    return acc;
  }, {});

  // 3. Convertir a array ordenado por popularidad
  const reporte = Object.entries(conteo)
    .map(([titulo, cantidad]) => ({ titulo, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad);

  console.log("\n📊 Reporte de popularidad GLOBAL de libros:");
  if (reporte.length === 0) {
    console.log("No hay préstamos registrados.");
  } else {
    reporte.forEach(item => {
      console.log(`- ${item.titulo}: ${item.cantidad} préstamo(s)`);
    });
  }

  return reporte;
}

const usuario = {
  nombre: "Ana",
  edad: 25,
  email: "ana@example.com",
  direccion: {
    calle: "Calle Principal",
    ciudad: "Madrid"
  }
};

const ana = new Usuario(usuario);
const libro_1 = libros[0]; // por ejemplo
const libro_2 = libros[2];
ana.ingresarLibro(libro_1);
ana.ingresarLibro(libro_2);

ana.mostrarHistorial();
// Marcar devuelto:
ana.marcarDevuelto("Harry Potter");
ana.marcarDevuelto("The Pragmatic Programmer");
// Multa de un libro específico:
ana.calcularMultaLibro("The Pragmatic Programmer");
// Multa total de todos los libros:
ana.calcularMultaTotal();
// Libros prestados
console.log("\n📚 Libros actualmente prestados:");
console.log(ana.obtenerLibrosPrestados());

// Usuarios
const usuario1 = new Usuario({ nombre: "Ana", edad: 25, email: "ana@example.com", direccion: { calle: "A", ciudad: "Madrid" } });
const usuario2 = new Usuario({ nombre: "Pedro", edad: 30, email: "pedro@example.com", direccion: { calle: "B", ciudad: "Santiago" } });
const usuario3 = new Usuario({ nombre: "Lucía", edad: 28, email: "lucia@example.com", direccion: { calle: "C", ciudad: "Lima" } });

// Cada uno pide libros
usuario1.ingresarLibro(libros[0]); // "JavaScript: The Good Parts"
usuario1.ingresarLibro(libros[1]); // "You Don't Know JS"

usuario2.ingresarLibro(libros[0]); // "JavaScript: The Good Parts"
usuario2.ingresarLibro(libros[2]); // "The Pragmatic Programmer"

usuario3.ingresarLibro(libros[0]); // "JavaScript: The Good Parts"
usuario3.ingresarLibro(libros[2]); // "The Pragmatic Programmer"

// Lista global de usuarios
const usuarios = [usuario1, usuario2, usuario3];
// Reporte de popularidad
reportePopularidadGlobal(usuarios);



