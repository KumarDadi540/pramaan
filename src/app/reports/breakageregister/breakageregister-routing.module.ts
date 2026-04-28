import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BreakageregisterPage } from './breakageregister.page';

const routes: Routes = [
  {
    path: '',
    component: BreakageregisterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BreakageregisterPageRoutingModule {}
