import { Routes } from '@angular/router';
import { CantantesComponent } from './pages/cantantes/cantantes.component';
import { CantanteFormComponent } from './components/cantantes/formulario/formulario.component';

export const routes: Routes = [
{
    path: "",
    component: CantantesComponent
}, 
{
  path: 'cantantes/nuevo',
  component: CantanteFormComponent
},
{
  path: 'cantantes/editar/:id',
  component: CantanteFormComponent
}
];
