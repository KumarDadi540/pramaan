import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WhreturnsPage } from './whreturns.page';

const routes: Routes = [
  {
    path: '',
    component: WhreturnsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WhreturnsPageRoutingModule {}
