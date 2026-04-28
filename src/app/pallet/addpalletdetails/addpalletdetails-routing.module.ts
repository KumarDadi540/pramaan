import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddpalletdetailsPage } from './addpalletdetails.page';

const routes: Routes = [
  {
    path: '',
    component: AddpalletdetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddpalletdetailsPageRoutingModule {}
