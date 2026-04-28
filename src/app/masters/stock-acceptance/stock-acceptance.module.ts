import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StockAcceptancePageRoutingModule } from './stock-acceptance-routing.module';

import { StockAcceptancePage } from './stock-acceptance.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StockAcceptancePageRoutingModule
  ],
  declarations: [StockAcceptancePage]
})
export class StockAcceptancePageModule {}
