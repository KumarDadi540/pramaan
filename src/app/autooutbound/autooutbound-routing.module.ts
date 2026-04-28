import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AutooutboundPage } from './autooutbound.page';

const routes: Routes = [
  {
    path: '',
    component: AutooutboundPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AutooutboundPageRoutingModule {}
