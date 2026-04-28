    import { ErrorHandler, NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SaveinbounddetailsPageRoutingModule } from './saveinbounddetails-routing.module';

import { SaveinbounddetailsPage } from './saveinbounddetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SaveinbounddetailsPageRoutingModule
  ],
  declarations: [SaveinbounddetailsPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class SaveinbounddetailsPageModule {}
