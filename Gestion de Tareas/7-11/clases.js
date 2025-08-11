class Tarea {
  constructor(id, nombre, estado = false) {
    this.id = id;
    this.nombre = nombre;
    this.estado = estado;
  }

  mostrarDetalles() {
    console.log(`ID: ${this.id} | Tarea: ${this.nombre} | Estado: ${this.estado ? "Completada" : "Pendiente"}`);
  }
}

class TareaImportante extends Tarea {
  constructor(id, nombre, estado, prioridad) {
    super(id, nombre, estado);
    this.prioridad = prioridad;
  }

  mostrarDetalles() {
    console.log(`ID: ${this.id} | Tarea: ${this.nombre} | Estado: ${this.estado ? "Completada" : "Pendiente"} | Prioridad: ${this.prioridad}`);
  }
}

module.exports = { Tarea, TareaImportante };
