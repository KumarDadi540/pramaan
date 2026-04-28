import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LostdamageregisterPage } from './lostdamageregister.page';

const routes: Routes = [
  {
    path: '',
    component: LostdamageregisterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LostdamageregisterPageRoutingModule {}
