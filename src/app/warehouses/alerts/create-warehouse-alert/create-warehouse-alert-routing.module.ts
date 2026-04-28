import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CreateWarehouseAlertPage } from './create-warehouse-alert.page';

const routes: Routes = [
  {
    path: '',
    component: CreateWarehouseAlertPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CreateWarehouseAlertPageRoutingModule {}
