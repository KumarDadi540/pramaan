import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CreateWarehousePageRoutingModule } from './create-warehouse-routing.module';

import { CreateWarehousePage } from './create-warehouse.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CreateWarehousePageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [CreateWarehousePage]
})
export class CreateWarehousePageModule {}
