import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OutbounddetailsPage } from './outbounddetails.page';

const routes: Routes = [
  {
    path: '',
    component: OutbounddetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutbounddetailsPageRoutingModule {}
