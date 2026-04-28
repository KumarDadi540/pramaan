import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlushstockPageRoutingModule } from './flushstock-routing.module';

import { FlushstockPage } from './flushstock.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FlushstockPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [FlushstockPage]
})
export class FlushstockPageModule {}
