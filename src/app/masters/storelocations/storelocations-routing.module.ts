import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StorelocationsPage } from './storelocations.page';

const routes: Routes = [
  {
    path: '',
    component: StorelocationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StorelocationsPageRoutingModule {}
