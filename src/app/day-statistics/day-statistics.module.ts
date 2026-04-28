import { NgModule, CUSTOM_ELEMENTS_SCHEMA  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DayStatisticsPageRoutingModule } from './day-statistics-routing.module';

import { DayStatisticsPage } from './day-statistics.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DayStatisticsPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [DayStatisticsPage],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class DayStatisticsPageModule {}
