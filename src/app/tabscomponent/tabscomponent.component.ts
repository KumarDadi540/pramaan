import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, PopoverController, ModalController } from '@ionic/angular';
import { PopoverComponent } from '../popover/popover.component';
import { Popover1Component } from '../popover1/popover1.component';
import { Popover2Component } from '../popover2/popover2.component';

@Component({
  selector: 'app-tabscomponent',
  templateUrl: './tabscomponent.component.html',
  styleUrls: ['./tabscomponent.component.scss'],
})
export class TabscomponentComponent implements OnInit {

 
colorName:string='';
constructor(public alertController:AlertController,
  public router:Router,
  public popoverController:PopoverController,
  public ViewController:ModalController) {}


async presentPopover(ev) {
  console.log(ev)
  this.popoverController.dismiss();
  console.log(ev);
  if(ev=="Masters"){
    this.colorName='Masters';
    const popover = await this.popoverController.create({
      component: PopoverComponent,
      showBackdrop: false,
      cssClass: 'popover-top-right', 
      
      // translucent: true
    });
    await popover.present();
    const { role } = await popover.onDidDismiss();
    console.log('onDidDismiss resolved with role', role,ev);

  }
  else if(ev=="Transactions"){
    this.colorName='Transactions';
    const popover = await this.popoverController.create({
      component: Popover1Component,
      cssClass: 'popover-top-right1', 
      showBackdrop: false,
    });
    await popover.present();
    const { role } = await popover.onDidDismiss();
    console.log('onDidDismiss resolved with role', role,ev);

  }
  else if(ev=="Reports"){
    this.colorName='Reports';
    const popover = await this.popoverController.create({
      component: Popover2Component,
      cssClass: 'popover-top-right2', 
      showBackdrop: false,
    });
    await popover.present();
    const { role } = await popover.onDidDismiss();
    console.log('onDidDismiss resolved with role', role,ev);

  }
  // const { role } = await popover.onDidDismiss();
  // console.log('onDidDismiss resolved with role', role);
}
permissions(){
  this.colorName='Permissions';
  this.popoverController.dismiss();
  this.router.navigate(['/permissions']); 
}
ngOnInit(){
  
}
}
