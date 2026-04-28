import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReplacementsPage } from './replacements.page';

const routes: Routes = [
  {
    path: '',
    component: ReplacementsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReplacementsPageRoutingModule {}
