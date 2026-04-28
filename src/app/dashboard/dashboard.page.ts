import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, PopoverController } from '@ionic/angular';
import { PopoverComponent } from '../popover/popover.component';
import { Popover1Component } from '../popover1/popover1.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  usernamedata: any;
  username: any;
  code: any;
  warehouse: any;
  constructor(
    public router:Router,

    public popoverController:PopoverController,
    public ViewController:ModalController
  ) { }

  ngOnInit(){} 
  ionViewWillEnter(){
    localStorage.removeItem("finalserveruploadinBMain");
    localStorage.removeItem("finalserveruploadpalletMain");
    localStorage.removeItem("finalserveruploadoutboundmain");    
    localStorage.removeItem("inneridSavedLocal");
    localStorage.removeItem("palletdatasavedlocal");
    localStorage.removeItem("outbounddatasavedlocal");
    localStorage.removeItem("sessioncount");
    localStorage.removeItem("childcount");
    localStorage.removeItem("keyboardenable");
    localStorage.removeItem("headertabledata");
    localStorage.removeItem("movementDtoMain");
    localStorage.removeItem("movementMaintoD");
    localStorage.removeItem("flushstock");
    this.usernamedata=JSON.parse(localStorage.getItem("warehouseloginDetails"));
    console.log( this.usernamedata);
    this.username=this.usernamedata.UserName;
    console.log(this.usernamedata);
    this.warehouse = JSON.parse(localStorage.getItem('warehouse'));
    this.code=this.warehouse.Wid;
  }
  // btnUsers(){
  //  this.router.navigate(['/users']);
  // }
  // products(){
  //  this.router.navigate(['/products']);
  // }
  // storelocations(){
  //   this.router.navigate(['/storelocations']);
  // }
  // permissions(){
  //   this.router.navigate(['/permissions']);
  // }
  // setup(){
  //   this.router.navigate(['/setup']);
  // }  
  // stockAcceptance(){
  //   this.router.navigate(['/stock-acceptance']);
  // }
  // inbound(){
  //   this.router.navigate(['/inbound']);
  // }
  // palletpackage(){
  //   this.router.navigate(['/pallet']);
  // }
  btnlogo1(){ 
    this.router.navigate(['/search']);
  }
  btnlogo2(){
  this.router.navigate(['/day-statistics']);
  }
  btnlogo3(){
  this.router.navigate(['/stockledger']);
  }
  btnlogo4(){
  this.router.navigate(['/stock-management']);
  }
  btnlogo6(){
  this.router.navigate(['/server-upload']);
  }
  btnlogo5(){
  this.router.navigate(['/backup']);
  }
  // outbound(){
  // this.router.navigate(['/outbound']);
  // }
  // palletRegister(){
  //   this.router.navigate(['/pallet-register']);
  // }
  // inboundRegister(){
  //   this.router.navigate(['/inboundregister']);
  // }
  // palletbreakage(){
  //   this.router.navigate(['/palletbreakage']);
  // }
  // outboundregister(){
  //   this.router.navigate(['/outboundregister']);
  // }
  // breakageregister(){
  //   this.router.navigate(['/breakageregister']);
  // }
  // lostdamageregister(){
  //   this.router.navigate(['/lostdamageregister']);
  // }
  // Outboundcancel(){
  //   this.router.navigate(['/outboundcancelation']);
  // }
  // autoaccept(){
  //   this.router.navigate(['/autooutbound']);
  // }
  
   
}
