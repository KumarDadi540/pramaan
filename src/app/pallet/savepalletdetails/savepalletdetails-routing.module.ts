import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SavepalletdetailsPage } from './savepalletdetails.page';

const routes: Routes = [
  {
    path: '',
    component: SavepalletdetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SavepalletdetailsPageRoutingModule {}
