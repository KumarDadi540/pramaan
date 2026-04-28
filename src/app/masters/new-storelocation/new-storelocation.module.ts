import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NewStorelocationPageRoutingModule } from './new-storelocation-routing.module';

import { NewStorelocationPage } from './new-storelocation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NewStorelocationPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [NewStorelocationPage]
})
export class NewStorelocationPageModule {}
