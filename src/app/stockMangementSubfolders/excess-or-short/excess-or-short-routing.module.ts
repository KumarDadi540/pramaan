import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExcessOrShortPage } from './excess-or-short.page';

const routes: Routes = [
  {
    path: '',
    component: ExcessOrShortPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExcessOrShortPageRoutingModule {}
