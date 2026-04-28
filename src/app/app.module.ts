import { NgModule,ErrorHandler, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import {  IonicRouteStrategy } from '@ionic/angular'; 

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SQLite } from '@ionic-native/sqlite/ngx';
import { HttpClientModule } from '@angular/common/http';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { Network } from '@ionic-native/network/ngx';
import { SqliteDbCopy } from '@ionic-native/sqlite-db-copy/ngx';
import { File } from '@ionic-native/file/ngx';
// import { File } from '@awesome-cordova-plugins/file/ngx';
import { SQLitePorter } from '@ionic-native/sqlite-porter/ngx';
import { Keyboard } from '@ionic-native/keyboard/ngx';
import { InputScrollDirective } from './input-scroll.directive';
import { HideKeyboardModule } from 'hide-keyboard';
import { IonicKeyboardAssist } from 'ionic-keyboard-assist';
import { IntegerInputDirectiveDirective } from './integer-input-directive.directive';
import { IonicModule } from '@ionic/angular'; 
import { SharedModuleNew } from './popoverM.module';
import { IonicStorageModule } from '@ionic/storage-angular';
import { FileChooser } from '@ionic-native/file-chooser/ngx';
import { FilePath } from '@ionic-native/file-path/ngx';
 
@NgModule({
  declarations: [AppComponent, InputScrollDirective, IntegerInputDirectiveDirective],
  entryComponents: [],
  imports: [BrowserModule,
     IonicModule.forRoot({
      scrollPadding: false,
      scrollAssist: false
      
     }),
    //  mode:'md',
    //  scrollPadding: false,
    //  scrollAssist: true,
    IonicStorageModule.forRoot(),
     AppRoutingModule,HttpClientModule,
     Ng2SearchPipeModule, 
     HideKeyboardModule ,
     SharedModuleNew
    ],

  providers: [IonicKeyboardAssist,Keyboard,SQLite,SqliteDbCopy,SQLitePorter,File,Network,FileChooser,FilePath,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
