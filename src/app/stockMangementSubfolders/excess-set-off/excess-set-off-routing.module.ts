import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExcessSetOffPage } from './excess-set-off.page';

const routes: Routes = [
  {
    path: '',
    component: ExcessSetOffPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExcessSetOffPageRoutingModule {}
