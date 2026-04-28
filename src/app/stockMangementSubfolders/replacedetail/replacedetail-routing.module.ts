import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReplacedetailPage } from './replacedetail.page';

const routes: Routes = [
  {
    path: '',
    component: ReplacedetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReplacedetailPageRoutingModule {}
