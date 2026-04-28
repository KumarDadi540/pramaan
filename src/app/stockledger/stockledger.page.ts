import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HhtDatabaseService } from '../services/hht-database.service';

@Component({
  selector: 'app-stockledger',
  templateUrl: './stockledger.page.html',
  styleUrls: ['./stockledger.page.scss'],
})
export class StockledgerPage implements OnInit {
  newSL: FormGroup;
  
  datatablefinalData: any=[];
  datatableData: any = [];
  fromDateSelected: any;
  toDateSelected: any;
  totalIn: any=0;
  totalOut: any=0;
  isSubmitted: any;
  Products: any;
  opening: any;
  data: any;
  InQty: number=0;
  OutQty: number=0;
  closing: number=0;
  show: boolean=false;
  warehousedetails: any;
  constructor(
    public formBuilder:FormBuilder,
    public router:Router,
    public api:HhtDatabaseService
    ){
    this.newSL = this.formBuilder.group({
      // storelocation: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
      fromDate:['', Validators.required] ,
      toDate:['', Validators.required] ,
      itemid:['', Validators.required] 
      // opening:['', Validators.required] ,
      // closing:['', Validators.required] 
    });  
  
   }
   get errorControl() {
    return this.newSL.controls;
  }
  ngOnInit() {
  }
  btnDisplay(){
    this.isSubmitted=true;
    if(this.newSL.valid){
      var fromdate = new Date(this.newSL.value.fromDate);  
      var fromdate1 =  (fromdate.getMonth()+1)+'/'+fromdate.getDate()+'/'+fromdate.getFullYear();
       
      var todate = new Date(this.newSL.value.toDate);
      var todate1 =  (todate.getMonth()+1)+'/'+ todate.getDate()+'/'+todate.getFullYear();
      
       
     console.log(todate1,fromdate1);
     console.log({
       StoreLocation:this.warehousedetails.StoreLocation,
      WareHouseId:this.warehousedetails.Wid,
      ToDate:todate1,
      FromDate:fromdate1,
      Itemid:this.newSL.value.itemid
     });
     this.api.stockledger({
      StoreLocation:this.warehousedetails.StoreLocation,
      WareHouseId:this.warehousedetails.Wid,
      ToDate:todate1,
      FromDate:fromdate1,
      Itemid:this.newSL.value.itemid
      //  StoreLocation:"ARAM-HYD",
      //   WareHouseId:"Y102",
      //   ToDate:"12/06/2021",
      //   FromDate:"12/06/2019",
      //   Itemid:"6"
     }).subscribe((res:any)=>{
       console.log(res);
       console.log(res);
       if(res.status=="success"){
         this.data=res.Data;
         console.log(this.data);
         this.InQty=0;
         this.OutQty=0;
         for(let i=0;i<this.data.length;i++){
           console.log(this.data[i].InQty);
           this.InQty=this.InQty+this.data[i].InQty;
           console.log(this.InQty);
           this.OutQty=this.OutQty+this.data[i].OutQty;
         }
       }
       this.api.stockOpening({
        // StoreLocation:"ARAM-HYD",
        // WareHouseId:"Y102",
        // ToDate:"12/06/2021",
        // FromDate:"12/06/2019",
        // Itemid:"6"
        StoreLocation:this.warehousedetails.StoreLocation,
        WareHouseId:this.warehousedetails.Wid,
        ToDate:todate1,
        FromDate:fromdate1,
        Itemid:this.newSL.value.itemid
       }).subscribe((res:any)=>{
         console.log(res);
         this.closing=0;
         this.opening=0;
         if(res.status=="success"){
            this.show=true;
           this.opening=res.Data[0].Opening;
           console.log(this.opening);
           this.closing=this.opening+this.InQty-this.OutQty;
         }
       })
     })
    }else{
      alert("Please Enter Details");
      return false;
    }
    // this.datatablefinalData=[]
    //   this.totalIn=0
    //   this.totalOut=0
    //   this.fromAndToDaeComparision()
  }
  btnExit(){
    this.router.navigate(['/dashboard'])
  }
  
  changeFromDate(value){
    console.log("from date")
    this.fromDateSelected =new Date(value)
  }
  changeToDate(value){
    console.log("to date")
    this.toDateSelected = new Date(value)
  }
 
  ionViewWillEnter(){
   
    this.api.getProducts().subscribe((res:any)=>{
      console.log(res,"res");
      this.Products=res.products;
    });
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    console.log(this.warehousedetails);
  }
  
}
