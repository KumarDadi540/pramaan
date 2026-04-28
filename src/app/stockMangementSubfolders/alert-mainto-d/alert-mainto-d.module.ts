import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AlertMaintoDPageRoutingModule } from './alert-mainto-d-routing.module';

import { AlertMaintoDPage } from './alert-mainto-d.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AlertMaintoDPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AlertMaintoDPage]
})
export class AlertMaintoDPageModule {}
