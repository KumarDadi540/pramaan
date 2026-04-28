import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { SqlService } from 'src/app/services/sql.service';

@Component({
  selector: 'app-lostdamageregister',
  templateUrl: './lostdamageregister.page.html',
  styleUrls: ['./lostdamageregister.page.scss'],
})
export class LostdamageregisterPage implements OnInit {

  newSL: FormGroup;
  isSubmitted: boolean;
  inbounddata: any=[];
  inbounddata1: any;
  length: number=0;
  show: boolean;
  date1: any;
  constructor(
    public formBuilder:FormBuilder,
    public network:Network,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public router:Router) {
    this.newSL = this.formBuilder.group({ 
      fromDate:['', Validators.required] ,
      toDate:['', Validators.required] ,
      source:['', Validators.required] 
    });
   }

  ngOnInit() {
  }
  btnDisplay(){
   
  
  }
  btnExit(){
    this.router.navigate(["/dashboard"]);

  }
ionViewWillEnter(){
 
  
}
get errorControl() {
    return this.newSL.controls;
  }

}
