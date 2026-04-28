import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AlertMaintoDPage } from './alert-mainto-d.page';

const routes: Routes = [
  {
    path: '',
    component: AlertMaintoDPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlertMaintoDPageRoutingModule {}
