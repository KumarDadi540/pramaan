import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PartnerDcReturnsPage } from './partner-dc-returns.page';

const routes: Routes = [
  {
    path: '',
    component: PartnerDcReturnsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PartnerDcReturnsPageRoutingModule {}
