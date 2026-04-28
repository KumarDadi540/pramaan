import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LessSetOffPage } from './less-set-off.page';

const routes: Routes = [
  {
    path: '',
    component: LessSetOffPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LessSetOffPageRoutingModule {}
