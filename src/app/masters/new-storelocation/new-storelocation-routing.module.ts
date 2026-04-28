import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NewStorelocationPage } from './new-storelocation.page';

const routes: Routes = [
  {
    path: '',
    component: NewStorelocationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NewStorelocationPageRoutingModule {}
