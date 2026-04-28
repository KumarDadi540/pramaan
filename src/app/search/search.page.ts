import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../services/sql.service';
import { HhtDatabaseService } from '../services/hht-database.service';
import { LoadercontrollerService } from '../services/loadercontroller.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {
  datapush: any=[];
  datapush1: any;
  datapush3: any=[];
  datapush2: any=[];
  datapusharray: any;
  datapuharray1: any;
  datapusharray3: any;
  datapusharray2: any;
  warehousedetails: any;
  checkdetails: any[];
  detailscodeprefix: any;
  NetworkMode: any;
  searchtext:string='';
  constructor(public router:Router,
    public network:Network,
    public api:HhtDatabaseService,
    public LoadingService:LoadercontrollerService,
    public sqlservice:SqlService) { }

  ngOnInit() {
  }
  btnExit(){
    this.router.navigate(['/dashboard'])
  }
  search(ev){  
    this.datapush=[];
    console.log(ev);
    if(this.searchtext!=''){
      this.LoadingService.present();
      if(this.network.type!="none"&&this.NetworkMode=="online"){
        this.api.searchdata({
        Id:ev,
        WareHouseId:this.warehousedetails.Wid
        }).subscribe((res:any)=>{
          console.log(res);
          if(res.status=="success"){
            this.LoadingService.dismiss();
            for(let i=0;i<res.DetailsData.length;i++){
              this.datapush.push(res.DetailsData[i]);
              if((i+1)==res.DetailsData.length){
                this.datapusharray= this.datapush;
              }
            }
           
          }else{
            this.LoadingService.dismiss();
            alert("Data Not Exists.");
          }
        })
        }else{
          this.LoadingService.present();
          this.sqlservice.gettblPalletMainsearch(ev,this.warehousedetails.Wid).then((res1:any)=>{
            if(res1.rows.length=="0"){
              this.secondapi(ev);
            }else{
              for(let i=0;i<res1.rows.length;i++){
              if((i+1)==res1.rows.length){
                this.sqlservice.gettblPalletMainsearch1(res1.rows.item(0).Header).then((res:any)=>{
                  for(let k=0;k<res.rows.length;k++){
                    this.datapush.push(res.rows.item(k));
                      if((k+1)==res.rows.length){
                        this.LoadingService.dismiss();
                       this.datapusharray= this.datapush;
                      }
                  }
                })
             
               
              }
              }
            }
          })
         
        }
    }else{
       alert("Please Enter Data.");
    }
   
   
  }
  secondapi(ev){
    this.sqlservice.getdatafromtablinboundandsearch(ev,this.warehousedetails.Wid).then((res1:any)=>{
      if(res1.rows.length=="0"){
          
        this.sqlservice.getdatafromtablinboundandsearch1(ev,this.warehousedetails.Wid).then((res1:any)=>{
          if(res1.rows.length=="0"){
            this.LoadingService.dismiss();
            alert("Data Not Exists.");   
          }else{
           for(let i=0;i<res1.rows.length;i++){
            if((i+1)==res1.rows.length){
              this.sqlservice.getdatafromdetailsheader(res1.rows.item(0).Header).then((res:any)=>{
                for(let k=0;k<res.rows.length;k++){
                  this.datapush.push(res.rows.item(k));
                    if((k+1)==res.rows.length){
                      this.LoadingService.dismiss();
                     this.datapusharray= this.datapush;
                    }
                }
              })
            }
           }
          }     
         }) 
         
      }else{
       for(let i=0;i<res1.rows.length;i++){
        if((i+1)==res1.rows.length){
          this.sqlservice.getdatafromdetailsheader(res1.rows.item(0).Header).then((res:any)=>{
            for(let k=0;k<res.rows.length;k++){
              this.datapush.push(res.rows.item(k));
                if((k+1)==res.rows.length){
                 this.LoadingService.dismiss();
                 this.datapusharray= this.datapush;
                }
            }
          })
        }
       }
      }     
     }) 
  }
 
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res:any)=>{
      console.log(res.rows.length);
      if(res.rows.length=="0"){  
        this.checkdetails=[];  
      }else{
        this.checkdetails=[];
        for(var i=0;i<res.rows.length;i++){
          console.log(res.rows.item(i));
          this.checkdetails.push(res.rows.item(i));
              if((i+1)==res.rows.length){
              this.detailscodeprefix=this.checkdetails[0];
              let e= this.detailscodeprefix; 
              this.NetworkMode=e.NetworkMode;      
              
          }
        }
      }
    })
  }
}
