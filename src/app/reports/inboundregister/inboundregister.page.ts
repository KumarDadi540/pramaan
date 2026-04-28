import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';

@Component({
  selector: 'app-inboundregister',
  templateUrl: './inboundregister.page.html',
  styleUrls: ['./inboundregister.page.scss'],
})
export class InboundregisterPage implements OnInit {
  newSL: FormGroup;
  isSubmitted: boolean;
  inbounddata: any=[];
  inbounddata1: any;
  length: number=0;
  show: boolean;
  date1: any;
  warehousedetails: any;
  constructor(
    public formBuilder:FormBuilder,
    public network:Network,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService,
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
    this.loaderservice.present();
  //  this.date1= this.moment().format("dddd, MMMM Do YYYY, h:mm:ss a"); // "Sunday, February 14th 2010, 3:25:50 pm"
  var today = new Date(this.newSL.value.fromDate); 
  var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
  let data1= date + ' '+ time;
  console.log(date);
  var today1 = new Date(this.newSL.value.toDate);
  var date1 = today1.getFullYear()+'-'+(today1.getMonth()+1)+'-'+today1.getDate();
  var time1 = today1.getHours()+':'+today1.getMinutes()+':'+today1.getSeconds();
  let data2= date1 + ' '+ time1;
  console.log(data1,data2)
   console.log(this.newSL.value);
    this.isSubmitted=true;
    if(this.newSL.valid){
           
        if(this.newSL.value.source=="Device"){
          if(date==date1){
            let data3=date+" 00:00:00";
             let data4=date1+" 23:59:00";
             debugger;
             console.log(data3,data4);
             this.sqlservice.inboundregister(data3,data4, this.warehousedetails.Wid).then((res:any)=>{
              console.log(res);
              if(res.rows.length=="0"){
                this.loaderservice.dismiss();
               alert("No Data Found.");
              }else{
                this.inbounddata=[];
                this.inbounddata1='';
               for(let i=0;i<res.rows.length;i++){
                 this.inbounddata.push(res.rows.item(i));
                 if((i+1)==res.rows.length){
                  this.loaderservice.dismiss();
                   this.inbounddata1=this.inbounddata;
                   console.log(this.inbounddata1,"this.inbounddata1");
                   this.show=true;
                   this.length=this.inbounddata1.length;
                 }
               }
              }
            })
          
          
          }else{
               this.sqlservice.inboundregister(data1,data2, this.warehousedetails.Wid).then((res:any)=>{
              console.log(res);
              if(res.rows.length=="0"){
                this.loaderservice.dismiss();
               alert("No Data Found.");
              }else{
                this.inbounddata=[];
                this.inbounddata1='';
               for(let i=0;i<res.rows.length;i++){
                 this.inbounddata.push(res.rows.item(i));
                 if((i+1)==res.rows.length){
                  this.loaderservice.dismiss();
                   this.inbounddata1=this.inbounddata;
                   console.log(this.inbounddata1,"this.inbounddata1");
                   this.show=true;
                   this.length=this.inbounddata1.length;
                 }
               }
              }
            })
          }
       }else{
        if(this.network.type=="none"){
          this.loaderservice.dismiss();
          alert("Please Check Your Internet Connection.");
        }else{ 
          debugger;
          this.api.inboundmainregister({
            FromPickDate:data1,
            ToPickDate:data2,
            WareHouseId:this.warehousedetails.Wid
          }).subscribe((res:any)=>{
            console.log(res,"res");
            this.inbounddata1='';
            if(res.status=="success"){
              this.loaderservice.dismiss();
              this.inbounddata1=res.tblInBooundMainData;
              this.show=true;
              this.length=this.inbounddata1.length;
            }else{
              this.loaderservice.dismiss();
              alert("No Information Found.");
            }

          })
        
        }        
      }
    }else{
      this.loaderservice.dismiss();
      alert("Please Enter Details.");
      return false;
    }
  
  }
  btnExit(){
    this.router.navigate(["/dashboard"]);

  }
ionViewWillEnter(){  
  this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
}
 get errorControl() {
    return this.newSL.controls;
  }
}
