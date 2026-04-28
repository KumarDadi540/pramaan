import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OutboundregisterPage } from './outboundregister.page';

const routes: Routes = [
  {
    path: '',
    component: OutboundregisterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutboundregisterPageRoutingModule {}
