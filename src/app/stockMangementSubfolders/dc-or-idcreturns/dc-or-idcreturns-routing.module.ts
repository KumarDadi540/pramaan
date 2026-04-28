import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DcOrIdcreturnsPage } from './dc-or-idcreturns.page';

const routes: Routes = [
  {
    path: '',
    component: DcOrIdcreturnsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DcOrIdcreturnsPageRoutingModule {}
