import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MovementfromDtMPage } from './movementfrom-dt-m.page';

const routes: Routes = [
  {
    path: '',
    component: MovementfromDtMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MovementfromDtMPageRoutingModule {}
