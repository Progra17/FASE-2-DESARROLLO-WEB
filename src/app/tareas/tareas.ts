import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './tareas.html',
  styleUrl: './tareas.css',
})
export class Tareas {
  //Permite agregar un inputEstatus para focusear al elemento que esta referenciando y asi poder desplazar la vista hacia este
  @ViewChild('inputEstatus') inputEstatus!: ElementRef;

  //Despues de completar la instanciacion del componente (todo lo de tareas) esjecutara la funcion o el codigo que tenga dentro
  //En este caso vaciamos o llenamos (segun como se vea) el formulario para que este en blanco excepto la parte de estatus
  //la cual en la fase 1 pedia que por default fuera POR HACER
  ngOnInit() {
    this.limpiarFormulario();
  }

  //Variable donde se guardara la informacion que envie el formulario, es decir, la tarea
  tarea: any;

  //Arreglo donde se guardaran las tareas
  tareas: any[] = [];

  //Estatus base del filtro
  estatusFiltro: string = "TODOS";

  //Variable donde se guardara la tarea seleccionada al dar doble clic
  tareaSeleccionada: any = null;
  //Variable donde se guardará el nuevo comentario en caso de que se agregue uno al actualizar la tarea
  nuevoComentario = "";


  //Funcion para agregar una nueva tarea
  agregarTarea(form: NgForm) {

    //Obtenemos la informacion de la tarea que se envia del formulario mediante una copia para evitar modificaciones al apuntar a la memoria
    const nueva = { ...this.tarea };
    if (this.camposVacios(nueva.id, nueva.idProyecto, nueva.titulo, nueva.descripcion, nueva.cliente,
      nueva.comentarios, nueva.fechaInicio, nueva.estatus)) {
      return;
    }

    //Agregamos la tarea que se envio del formulario al arreglo tareas, donde se almacenaran todas las tareas
    this.tareas.push(nueva);

    //Limpiamos el formulario
    this.limpiarFormulario();

    // Reseteamos el estado del formulario, para prevenir cualquier situacion o comportamiento extraño
    form.resetForm(this.tarea);

  }

  //Funcion para filtrar tareas
  get tareasFiltradas() {
    if (this.estatusFiltro === "TODOS") { //Si se selecionan el estatus TODOS
      return this.tareas; //Mostramos todo el contenido de la tabla
    } else {
      //En caso contrario, dependiendo del estatus seleccionado se filtran las tareas que coincidan con ese estatus y se muestran
      //gracias a filter
      return this.tareas.filter(t => t.estatus === this.estatusFiltro);
    }
  }

  //Informacion que se mostrará en el formulario la primera vez que se muestra y cada que lo limpiamos despues de agregar una tarea
  limpiarFormulario() {
    this.tarea = {
      id: null as number | null,
      titulo: "",
      fechaInicio: "",
      cliente: "",
      idProyecto: null as number | null,
      estatus: "POR HACER",
      descripcion: "",
      comentarios: ""
    };
  }

  //Funcion para dejar de apuntar a una tarea seleccionada con doble clic, basicamente ejecuta la funcionalidad de "cancelar"
  terminarEdicion() {
    this.tareaSeleccionada = null;
    this.nuevoComentario = "";
  }

  //Funcion para seleccionar una tarea con doble clic
  seleccionarTarea(t: any) {
    //De igual manera copiamos la tareaSeleccionada para evitar cualquier error, modificacion o fallo al apuntar a la memoria
    this.tareaSeleccionada = { ...t };

    //Con esta funcion hacemos que al seleccionar una tarea y desplegarse el formulario de "actualizacion", se desplase la pantalla
    //hacia donde esta ese formulario
    setTimeout(() => {
      const el = this.inputEstatus.nativeElement;
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    })
  }

  //Funcion para actualizar la tarea
  actualizarTarea() {
    if (!this.tareaSeleccionada) return; //Verificamos que si haya una tarea seleccionada, de lo contrario retornamos

    //Agregar nuevo comentario si existe
    if (this.nuevoComentario.trim()) { //Eliminamos espacios para verificar que haya un nuevo comentario
      const fecha = new Date().toLocaleString(); // Se extre la fecha y hora actual
      const comentarioConFecha = `[${fecha}] ${this.nuevoComentario}\n`; //Concatenamos la fecha al principio y el nuevo comentario despues
      //Concatenamos el comentario anterior con el nuevo comentario que ya incluye la fecha
      this.tareaSeleccionada.comentarios += comentarioConFecha;
      this.nuevoComentario = ""; // limpiamos el campo
    }

    //Actualizar la tarea en el arreglo original
    //Primero buscamos el indice de la tarea en el arreglo donde estan todas las tareas (se llama tareas)
    //El indice se consigue mediante el ID de la tarea, es decir, donde el id de la tarea que seleccionamos haga match con las tareas
    //en el arreglo. Si el ID es el 5  y tareas = [id = 1, id = 3, id = 5], el indice sera el numero 2
    const index = this.tareas.findIndex(t => t.id === this.tareaSeleccionada.id);
    if (index !== -1) {//Si la busqueda fue exitosa se actualiza la informacion en el arreglo, se manda un mensaje y se limpian targets
      this.tareas[index] = { ...this.tareaSeleccionada };
      alert("Tarea actualizada correctamente!");
      this.terminarEdicion();
    } else {
      alert("No se encontro la tarea");
    }

  }


  camposVacios(id: number | null, idProyecto: number | null, titulo: string, descripcion: string, cliente: string,
    comentarios: string, fecha: string, estatus: string) {
    //VERIFICAMOS QUE NO ESTE VACIO O SEA 0
    if (id === null || id <= 0) {
      alert("ID DE TAREA VACIO O INCORRECTO");
      return true;
    } else if (isNaN(id)) { //Si por algun motivo llegase a introducirse un valor textual, pasando la caracteristica de "number" en HTML
      alert("EL ID DE TAREA DEBE SER NUMERICO");
      return true;
    }

    //VERIFICADO
    if (!titulo.trim()) {
      alert("EL TITULO ESTA VACIO");
      return true;
    }

    //VERIFICADO
    if (!fecha.trim()) {
      alert("LA FECHA ESTA VACIA O INCOMPLETA");
      return true;
    }

    //VERIFICADO
    if (!cliente.trim()) {
      alert("EL CLIENTE ESTA VACIO");
      return true;
    }

    //VERIFICAMOS QUE NO ESTE VACIO O SEA 0
    if (idProyecto === null || idProyecto <= 0) {
      alert("ID DE PROYECTO VACIO O INCORRECTO");
      return true;
    } else if (isNaN(idProyecto)) { //Si por algun motivo llegase a introducirse un valor textual, pasando la caracteristica de "number" en HTML
      alert("EL ID DE PROYECTO DEBE SER NUMERICO");
      return true;
    }

    //VERIFICADO
    if (!estatus.trim()) {
      alert("EL ESTATUS ESTA VACIO");
      return true;
    }

    //VERIFICADO
    if (!descripcion.trim()) {
      alert("LA DESCRIPCION ESTA VACIA");
      return true;
    }

    //VERIFICADO
    if (!comentarios.trim()) {
      alert("LOS COMENTARIOS ESTAN VACIOS");
      return true;
    }

    return false;
  }

}
