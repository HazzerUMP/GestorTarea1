const readline = require("readline");

const tareas = [];
let contadorId = 1;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const agregarTarea = (nombre, estado = false) => {
  const nuevaTarea = {
    id: contadorId++,
    nombre,
    estado
  };
  const nuevaLista = [...tareas, nuevaTarea];
  tareas.length = 0;
  tareas.push(...nuevaLista);
  console.log("Tarea agregada.");
};

const mostrarTareas = () => {
  if (tareas.length === 0) {
    console.log("No hay tareas.");
    return;
  }

  console.log("\nLista de Tareas:");
  tareas.forEach(({ id, nombre, estado }) => {
    console.log(`ID: ${id} | ${nombre} | Estado: ${estado ? "Completa" : "Pendiente"}`);
  });
  console.log();
};

const editarNombreTarea = (id, nuevoNombre) => {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    tarea.nombre = nuevoNombre;
    console.log("Nombre de la tarea actualizado.");
  } else {
    console.log("Tarea no encontrada.");
  }
};

const marcarComoCompletada = (id) => {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    if (tarea.estado) {
      console.log("ℹLa tarea ya estaba completada.");
    } else {
      tarea.estado = true;
      console.log("Tarea marcada como completada.");
    }
  } else {
    console.log("Tarea no encontrada.");
  }
};

const eliminarTarea = (...ids) => {
  const nuevaLista = tareas.filter(t => !ids.includes(t.id));
  tareas.length = 0;
  tareas.push(...nuevaLista);
  console.log("🗑️ Tarea(s) eliminada(s).");
};

const mostrarMenu = () => {
  console.log(`
===== GESTIÓN DE TAREAS =====
1. Agregar tarea
2. Mostrar tareas
3. Editar nombre de tarea
4. Marcar tarea como completada
5. Eliminar tarea
6. Salir
`);
  rl.question("Selecciona una opción: ", manejarOpcion);
};

const manejarOpcion = (opcion) => {
  switch (opcion.trim()) {
    case "1":
      rl.question("Nombre de la tarea: ", (nombre) => {
        agregarTarea(nombre);
        mostrarMenu();
      });
      break;

    case "2":
      mostrarTareas();
      mostrarMenu();
      break;

    case "3":
      rl.question("ID de la tarea a editar: ", (idInput) => {
        const id = parseInt(idInput);
        rl.question("Nuevo nombre: ", (nuevoNombre) => {
          editarNombreTarea(id, nuevoNombre);
          mostrarMenu();
        });
      });
      break;

    case "4":
      rl.question("ID de la tarea a marcar como completada: ", (idInput) => {
        const id = parseInt(idInput);
        marcarComoCompletada(id);
        mostrarMenu();
      });
      break;

    case "5":
      rl.question("ID(s) de tarea a eliminar (separados por coma): ", (entrada) => {
        const ids = entrada
          .split(",")
          .map(id => parseInt(id.trim()))
          .filter(id => !isNaN(id));
        eliminarTarea(...ids);
        mostrarMenu();
      });
      break;

    case "6":
      console.log("¡Hasta luego!");
      rl.close();
      break;

    default:
      console.log("Opción no válida.");
      mostrarMenu();
  }
};

mostrarMenu();
