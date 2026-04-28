import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StockledgerPageRoutingModule } from './stockledger-routing.module';

import { StockledgerPage } from './stockledger.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StockledgerPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [StockledgerPage]
})
export class StockledgerPageModule {}
