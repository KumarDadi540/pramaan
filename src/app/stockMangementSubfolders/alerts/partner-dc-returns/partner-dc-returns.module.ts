import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PartnerDcReturnsPageRoutingModule } from './partner-dc-returns-routing.module';

import { PartnerDcReturnsPage } from './partner-dc-returns.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PartnerDcReturnsPageRoutingModule
  ],
  declarations: [PartnerDcReturnsPage]
})
export class PartnerDcReturnsPageModule {}
