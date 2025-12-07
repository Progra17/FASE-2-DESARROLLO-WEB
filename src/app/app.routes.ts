import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Tareas } from './tareas/tareas';

export const routes: Routes = [

    //Con esto hacemos que al entrar directamente al servidor ej. http://localhost:4200/ el archivo redireccione al path login
    //que seria el incio de sesion
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'tareas', component: Tareas }
];
