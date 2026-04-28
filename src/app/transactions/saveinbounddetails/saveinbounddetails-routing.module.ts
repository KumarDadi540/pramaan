import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SaveinbounddetailsPage } from './saveinbounddetails.page';

const routes: Routes = [
  {
    path: '',
    component: SaveinbounddetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SaveinbounddetailsPageRoutingModule {}
