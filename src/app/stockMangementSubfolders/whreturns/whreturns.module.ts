import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WhreturnsPageRoutingModule } from './whreturns-routing.module';

import { WhreturnsPage } from './whreturns.page';
import { Ng2SearchPipeModule } from 'ng2-search-filter';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WhreturnsPageRoutingModule,
    Ng2SearchPipeModule
  ],
  declarations: [WhreturnsPage],
   schemas: [
      CUSTOM_ELEMENTS_SCHEMA,
      NO_ERRORS_SCHEMA
    ]
})
export class WhreturnsPageModule {}
