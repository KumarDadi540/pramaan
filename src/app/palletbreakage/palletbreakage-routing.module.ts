import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PalletbreakagePage } from './palletbreakage.page';

const routes: Routes = [
  {
    path: '',
    component: PalletbreakagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PalletbreakagePageRoutingModule {}
