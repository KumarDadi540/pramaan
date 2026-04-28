import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlushstockPage } from './flushstock.page';

const routes: Routes = [
  {
    path: '',
    component: FlushstockPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlushstockPageRoutingModule {}
