import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HhtDatabaseService } from '../services/hht-database.service';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../services/sql.service';
import { AlertController } from '@ionic/angular';
import { LoadercontrollerService } from '../services/loadercontroller.service';

@Component({
  selector: 'app-palletbreakage',
  templateUrl: './palletbreakage.page.html',
  styleUrls: ['./palletbreakage.page.scss'],
})
export class PalletbreakagePage implements OnInit {
  palletid:string='';
  palletdetailsdata: any=[];
  palletdata: any;
  Header: any;
  totalcases: number=0;
  show: boolean;
  createdon: string;
  warehousedetails: any;
  palletdetailsdataserver: any=[];
  serverpalletdata: any;
  NetworkMode: any;
  detailscodeprefix: any;
  checkdetails: any=[]; 
  main: any;
  constructor(public router:Router,
    public sqlservice:SqlService,
    public Network:Network,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService,
    public alertController:AlertController) { }

  ngOnInit() {
  }
  btnNew(){
    this.palletdetailsdata=[];
    this.palletdata=[];
    this.palletid='';
    this.totalcases=0;
  }
  Breakpallet1(data){
    console.log(data);
    this.loaderservice.present();
    if(data!=""){
      if(this.Network.type!="none"&&this.NetworkMode=="online"){
        this.api.deletepalletbreakagedata({
          Header: this.Header
        }).subscribe((res:any)=>{
          console.log(res);
          let data1=data;
          if(res.message=="No data exist with this Header in pallet"){
            this.loaderservice.dismiss();
            alert("No data exist with this Header in pallet");
          }else{
            this.sqlservice.deletePalletDetailsData(this.Header).then((res:any)=>{
              this.sqlservice.deletePalletMainData(this.Header).then((res1:any)=>{
              })
            })  
            for(let i=0;i<data1.length;i++){
              let palletid=this.main;
              var today = new Date();
              var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
              var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
              this.createdon=date + ' '+ time; 
              this.sqlservice.InserttblBreakages1(palletid,this.createdon,data1[i].OuterId).then((res3:any)=>{
              })
              if((i+1)==data1.length){
                this.loaderservice.dismiss();
                alert("Success...");
                this.ionViewWillEnter(); 
                this.show=false;  
              }
            }
          }
        })
      }else{
    

      this.sqlservice.deletePalletDetailsData(this.Header).then((res:any)=>{
        this.sqlservice.deletePalletMainData(this.Header).then((res1:any)=>{
         for(let i=0;i<data.length;i++){
          let palletid=data[i].PalletId;
          var today = new Date();
          var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
          var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
          this.createdon=date + ' '+ time; 
          this.sqlservice.InserttblBreakages1(palletid,this.createdon,data[i].OuterId).then((res3:any)=>{
          })
          if((i+1)==data.length){
            this.loaderservice.dismiss();
            alert("Success..");
            this.ionViewWillEnter();
            this.show=false;
          }
         }
         
        })
      })
       
      
     
     }
    }    
  }
  async Breakpallet(data){ 
    console.log(this.palletdata);
    if(this.palletdata.length!=0){
      const alert = await this.alertController.create({ 
        header:'PalletId.',
        message: 'Are You Want To Break Child Count?', 
        buttons: [{ 
          text: 'No' 
        }, {
          text: 'Yes', 
          handler: () => {
          this.Breakpallet1(data);
          }
        }]
        }); 
        await alert.present();
    }else{
      alert("Please Enter Data.")
    }     
   
  }
  btnExt(){
    this.router.navigate(["/dashboard"]);
  }
  Checkpallet(ev){
    this.loaderservice.present();
    console.log(ev);
    if(ev==""){
      this.loaderservice.dismiss();
       alert("Please Enter Data.");
    }else{ 
       if(this.Network.type!="none"&&this.NetworkMode=='online'){
        this.api.getpalletbreakagedata({
          PalletId:ev,
          WareHouseId:this.warehousedetails.Wid
         }).subscribe((res:any)=>{
           console.log(res,"res"); 
           this.serverpalletdata=res.Data[0].Details;
           this.main=res.Data[0].Main[0].PalletId;
           this.Header=res.Data[0].Details[0].Header;
           this.palletdetailsdataserver=[];
           for(let i=0;i<this.serverpalletdata.length;i++){
             this.palletdetailsdataserver.push(this.serverpalletdata[i]);
             if((i+1)==this.serverpalletdata.length){
               this.show=true;
             this.palletdata=this.palletdetailsdataserver;
             this.totalcases=this.palletdata.length;
             this.loaderservice.dismiss();
             }
           }  
         })
      }else{
        this.sqlservice.getdatafromtablpalletanddetails1(ev,this.warehousedetails.Wid).then((res:any)=>{
          if(res.rows.length=="0"){
           this.loaderservice.dismiss();
           alert("No Information Found.");
          }else{
            this.Header=res.rows.item(0).Header;
            this.palletdetailsdata=[];
            for(let i=0;i<res.rows.length;i++){
              this.palletdetailsdata.push(res.rows.item(i));
              if((i+1)==res.rows.length){
                this.show=true;
              this.palletdata=this.palletdetailsdata;
              console.log(this.palletdata,"this.palletdata");
              this.totalcases=this.palletdata.length;
              this.loaderservice.dismiss();
              }
            }       
          }
        })
     
      }
   
    }

  }
  ionViewWillEnter(){
    this.palletdetailsdata=[];
    this.palletdata=[];
    this.palletid='';
    this.totalcases=0;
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
                
              // this.NetworkMode="online"; 
          }
        }
      }
    })
  }
}
