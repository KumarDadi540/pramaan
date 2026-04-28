import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MovementfromMtDPage } from './movementfrom-mt-d.page';

const routes: Routes = [
  {
    path: '',
    component: MovementfromMtDPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MovementfromMtDPageRoutingModule {}
