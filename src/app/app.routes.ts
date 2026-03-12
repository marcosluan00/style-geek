import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { CustomEncomendasPageComponent } from './pages/custom-encomendas-page/custom-encomendas-page.component';
import { AdminPortalComponent } from './pages/admin-portal/admin-portal.component';

import { CatalogPageComponent } from './pages/catalog-page/catalog-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'encomendas', component: CustomEncomendasPageComponent },
  { path: 'admin', component: AdminPortalComponent },
  { path: 'catalogo', component: CatalogPageComponent },
  { path: '**', redirectTo: '' }
];
