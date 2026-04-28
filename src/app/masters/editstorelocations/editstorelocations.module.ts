import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditstorelocationsPageRoutingModule } from './editstorelocations-routing.module';

import { EditstorelocationsPage } from './editstorelocations.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditstorelocationsPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditstorelocationsPage]
})
export class EditstorelocationsPageModule {}
