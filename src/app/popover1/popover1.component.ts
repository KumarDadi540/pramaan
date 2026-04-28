import { Component, OnInit } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-popover1',
  templateUrl: './popover1.component.html',
  styleUrls: ['./popover1.component.scss'],
})
export class Popover1Component implements OnInit {

  constructor(public route:Router,
    public poppover:PopoverController) { }

  ngOnInit() {}
  open(ev){
  this.poppover.dismiss();
  if(ev=='1'){
   this.route.navigate(["/inbound"]);
  }else if(ev=="2"){
    this.route.navigate(["/pallet"]);
  }
  else if(ev=="3"){
    this.route.navigate(["/outbound"]);
  }
  else if(ev=="4"){
    this.route.navigate(["/autooutbound"]);
  }
  else if(ev=="5"){
    this.route.navigate(["/palletbreakage"]);
  }
  } 
}
