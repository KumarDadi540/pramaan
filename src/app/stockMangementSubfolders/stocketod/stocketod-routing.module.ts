import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StocketodPage } from './stocketod.page';

const routes: Routes = [
  {
    path: '',
    component: StocketodPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StocketodPageRoutingModule {}
