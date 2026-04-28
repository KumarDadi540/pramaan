import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StorelocationsPageRoutingModule } from './storelocations-routing.module';

import { StorelocationsPage } from './storelocations.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StorelocationsPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [StorelocationsPage]
})
export class StorelocationsPageModule {}
