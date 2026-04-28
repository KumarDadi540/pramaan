import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlushdetailsPageRoutingModule } from './flushdetails-routing.module';

import { FlushdetailsPage } from './flushdetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FlushdetailsPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [FlushdetailsPage]
})
export class FlushdetailsPageModule {}
