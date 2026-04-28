import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PalletPage } from './pallet.page';

const routes: Routes = [
  {
    path: '',
    component: PalletPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PalletPageRoutingModule {}
