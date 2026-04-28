import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AlertinbounddetailsPage } from './alertinbounddetails.page';

const routes: Routes = [
  {
    path: '',
    component: AlertinbounddetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlertinbounddetailsPageRoutingModule {}
