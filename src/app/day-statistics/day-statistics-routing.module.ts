import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DayStatisticsPage } from './day-statistics.page';

const routes: Routes = [
  {
    path: '',
    component: DayStatisticsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DayStatisticsPageRoutingModule {}
