const { Tarea, TareaImportante } = require("./clases");

const tareasMap = new Map();
const tareasCompletadas = new Set();

let idActual = 1;

function* generadorTareas(map) {
  let index = 0;
  for (const [id, tarea] of map) {
    yield { index, tarea };
    index++;
  }
}

const cargarTareasAsync = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const t1 = new Tarea(idActual++, "Leer un libro", false);
      const t2 = new TareaImportante(idActual++, "Estudiar para el examen", false, "Alta");
      const t3 = new Tarea(idActual++, "Sacar la basura", true);

      tareasMap.set(t1.id, t1);
      tareasMap.set(t2.id, t2);
      tareasMap.set(t3.id, t3);

      if (t3.estado) tareasCompletadas.add(t3.id);

      resolve("Tareas cargadas exitosamente.");
    }, 1000);
  });
};

const mostrarTareasConGenerador = () => {
  const gen = generadorTareas(tareasMap);
  for (let tareaItem of gen) {
    const { index, tarea } = tareaItem;
    console.log(`#${index + 1}`);
    tarea.mostrarDetalles();
  }
};

const iniciar = async () => {
  console.log("Cargando tareas...");
  const mensaje = await cargarTareasAsync();
  console.log(mensaje);

  console.log("\nTodas las tareas:");
  mostrarTareasConGenerador();

  console.log("\nIDs de tareas completadas:", Array.from(tareasCompletadas).join(", "));
};

iniciar();
