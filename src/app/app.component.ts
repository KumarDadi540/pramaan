import { Component } from '@angular/core';
import { Platform, AlertController, ModalController } from '@ionic/angular';
import { SqlService } from './services/sql.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { IonicKeyboardAssist } from 'ionic-keyboard-assist';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  declare backButtonSubscription: any;
  LoginHistory: any;
  constructor(public sqlservice:SqlService,
    private keyboardAssist: IonicKeyboardAssist,
    public alertController:AlertController,
    public route:Router,
    public location: Location,public modal:ModalController,
    public platform:Platform) {
    this.initializeApp();
  }
  initializeApp() {
    this.platform.ready().then(() => {
      document.body.setAttribute('data-theme', 'light');
      document.body.classList.toggle('dark', false);
      });
    this.keyboardAssist.init();
    var today = new Date();
    var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
    var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
    console.log(date + ' '+ time);    
    localStorage.removeItem("Login")
    this.platform.backButton.subscribeWithPriority(-1, () => {
      debugger;
      console.log(this.route.url);   
      if(this.route.url == "/dashboard"){
           this.presentAlertConfirm();
        }
      else if(this.route.url == "/warehouse-selection"){
        this.presentAlertConfirm();
      }
        else{
          this.modal.dismiss({ 
            'dismissed': true,
          })
        } 
    })


    this.platform.ready().then(() => {
      // this.LoginHistory = JSON.parse(localStorage.getItem("Login"));
      // if (this.LoginHistory == "" || this.LoginHistory == undefined || this.LoginHistory == null) {
      //   this.route.navigateByUrl('/warehouse-selection',{ skipLocationChange: true })
      // }else{
      //   if(this.LoginHistory=="Yes"){
      //     this.route.navigateByUrl('/dashboard',{ replaceUrl: true })
      //   }
      // }  
        this.sqlservice.createDatabase();
    })
  }
  ngAfterViewInit() { 
    // this.backButtonSubscription = this.platform.backButton.subscribe(() => {
    //  this.presentAlertConfirm();
    // });
  }
  async presentAlertConfirm(){
    const alert = await this.alertController.create({
      header: 'Quit?',
      buttons: [
         {
          text: 'Cancel',
          role: 'cancel',
           cssClass: 'secondary',
           handler: (blah) => {
              console.log('Confirm Cancel: blah');
           }
          },
          {
          text: 'Okay',
          handler: () => {
            navigator['app'].exitApp();
          }
         }
        ] 
      });
    await alert.present();
  }
  ngOnDestroy() { 
    // this.backButtonSubscription.unsubscribe();
  }
}
