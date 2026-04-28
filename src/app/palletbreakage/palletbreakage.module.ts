import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PalletbreakagePageRoutingModule } from './palletbreakage-routing.module';

import { PalletbreakagePage } from './palletbreakage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PalletbreakagePageRoutingModule
  ],
  declarations: [PalletbreakagePage]
})
export class PalletbreakagePageModule {}
