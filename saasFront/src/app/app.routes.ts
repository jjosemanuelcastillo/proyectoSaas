import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegistroComponent } from './features/auth/registro/registro.component';
import { InicioComponent } from './inicio/inicio.component';
import { authGuard } from './auth.guard';
import { DetailsBusinessComponent } from './details-business/details-business.component';

export const routes: Routes = [
  {path:'registro', component: RegistroComponent},
  {path:'login', component: LoginComponent},
  { path: 'inicio', component: InicioComponent, canActivate: [authGuard] },
  { path: 'negocio/:slug', component: DetailsBusinessComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
];
