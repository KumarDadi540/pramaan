import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AlertNewStorelocationPage } from './alert-new-storelocation.page';

const routes: Routes = [
  {
    path: '',
    component: AlertNewStorelocationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlertNewStorelocationPageRoutingModule {}
