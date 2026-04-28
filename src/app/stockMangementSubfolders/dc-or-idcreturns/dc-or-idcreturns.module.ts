import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DcOrIdcreturnsPageRoutingModule } from './dc-or-idcreturns-routing.module';

import { DcOrIdcreturnsPage } from './dc-or-idcreturns.page';
import { Ng2SearchPipeModule } from 'ng2-search-filter';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DcOrIdcreturnsPageRoutingModule,
    Ng2SearchPipeModule,
    ReactiveFormsModule
  ],
  declarations: [DcOrIdcreturnsPage]
})
export class DcOrIdcreturnsPageModule {}
