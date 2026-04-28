import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditstorelocationsPage } from './editstorelocations.page';

const routes: Routes = [
  {
    path: '',
    component: EditstorelocationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditstorelocationsPageRoutingModule {}
