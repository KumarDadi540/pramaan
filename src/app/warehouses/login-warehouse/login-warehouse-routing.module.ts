import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LoginWarehousePage } from './login-warehouse.page';

const routes: Routes = [
  {
    path: '',
    component: LoginWarehousePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoginWarehousePageRoutingModule {}
