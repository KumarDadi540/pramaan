import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LoginWarehousePageRoutingModule } from './login-warehouse-routing.module';

import { LoginWarehousePage } from './login-warehouse.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginWarehousePageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [LoginWarehousePage]
})
export class LoginWarehousePageModule {}
