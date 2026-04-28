import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlushdetailsPage } from './flushdetails.page';

const routes: Routes = [
  {
    path: '',
    component: FlushdetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlushdetailsPageRoutingModule {}
