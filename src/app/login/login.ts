import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  //Creamos un constructor de Router para poder acceder a los paths o rutas que tengamos en app.rotues.ts
  constructor(private router: Router) {}


  validarSesion(form: any) {
    const usuario = form.value.usuario;
    const password = form.value.password;

    if(usuario === "admin" && password === "1234"){
      //alert("SESION INICIADA CORRECTAMENTE");
      //Debido al constructor podemos direccionarnos a la ruta "tareas"
      this.router.navigate(['/tareas']);
    }else{
      alert("USUARIO Y/O CONTRASEÑA INVALIDOS");
    }
  }
}
