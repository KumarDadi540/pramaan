import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AlertDtoMainPage } from './alert-dto-main.page';

const routes: Routes = [
  {
    path: '',
    component: AlertDtoMainPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlertDtoMainPageRoutingModule {}
