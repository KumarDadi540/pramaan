import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';

@Component({
  selector: 'app-popover',
  templateUrl: './popover.component.html',
  styleUrls: ['./popover.component.scss'],
})
export class PopoverComponent implements OnInit {

  constructor(public route:Router,
    public poppover:PopoverController) { }

  ngOnInit() {}
  open(ev){
  this.poppover.dismiss();
  if(ev=='1'){
   this.route.navigate(["/users"]);
  }else if(ev=="2"){
    this.route.navigate(["/products"]);
  }
  else if(ev=="3"){
    this.route.navigate(["/storelocations"]);
  }
  else if(ev=="4"){
    this.route.navigate(["/stock-acceptance"]);
  }
  else if(ev=="5"){
    this.route.navigate(["/setup"]);
  }
  } 
}
