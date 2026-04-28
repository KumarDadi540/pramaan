import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CreateWarehouseAlertPageRoutingModule } from './create-warehouse-alert-routing.module';

import { CreateWarehouseAlertPage } from './create-warehouse-alert.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CreateWarehouseAlertPageRoutingModule
  ],
  declarations: [CreateWarehouseAlertPage]
})
export class CreateWarehouseAlertPageModule {}
