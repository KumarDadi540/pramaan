import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ServerUploadPage } from './server-upload.page';

const routes: Routes = [
  {
    path: '',
    component: ServerUploadPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ServerUploadPageRoutingModule {}
