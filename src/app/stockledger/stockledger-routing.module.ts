import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StockledgerPage } from './stockledger.page';

const routes: Routes = [
  {
    path: '',
    component: StockledgerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StockledgerPageRoutingModule {}
