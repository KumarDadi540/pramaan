import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WarehouseSelectionPageRoutingModule } from './warehouse-selection-routing.module';

import { WarehouseSelectionPage } from './warehouse-selection.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WarehouseSelectionPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [WarehouseSelectionPage]
})
export class WarehouseSelectionPageModule {}
