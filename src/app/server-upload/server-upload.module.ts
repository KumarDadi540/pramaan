import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ServerUploadPageRoutingModule } from './server-upload-routing.module';

import { ServerUploadPage } from './server-upload.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ServerUploadPageRoutingModule
  ],
  declarations: [ServerUploadPage]
})
export class ServerUploadPageModule {}
