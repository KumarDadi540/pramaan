import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';

@Component({
  selector: 'app-popover2',
  templateUrl: './popover2.component.html',
  styleUrls: ['./popover2.component.scss'],
})
export class Popover2Component implements OnInit {

  constructor(public route:Router,
    public poppover:PopoverController) { }

  ngOnInit() {}
  open(ev){
  this.poppover.dismiss();
  if(ev=='1'){
   this.route.navigate(["/inboundregister"]);
  }else if(ev=="2"){
    this.route.navigate(["/pallet-register"]);
  }
  else if(ev=="3"){
    this.route.navigate(["/outboundregister"]);
  }
  else if(ev=="4"){
    this.route.navigate(["/lostdamageregister"]);
  }
  else if(ev=="5"){
    this.route.navigate(["/breakageregister"]);
  }
  else if(ev=="6"){
    this.route.navigate(["/outboundcancelation"]);
  }
  } 
}
