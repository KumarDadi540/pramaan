import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SaveoutboundPage } from './saveoutbound.page';

const routes: Routes = [
  {
    path: '',
    component: SaveoutboundPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SaveoutboundPageRoutingModule {}
