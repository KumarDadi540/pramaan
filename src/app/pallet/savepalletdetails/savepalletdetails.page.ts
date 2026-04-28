import { Component, Input, OnInit } from '@angular/core';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { ModalController } from '@ionic/angular';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from '../../services/loadercontroller.service';
 
@Component({
  selector: 'app-savepalletdetails',
  templateUrl: './savepalletdetails.page.html',
  styleUrls: ['./savepalletdetails.page.scss'],
})
export class SavepalletdetailsPage implements OnInit {
  @Input() value: any; 
  @Input() bottompalletId: any;
  userlogindetails: any;
  value1: any=[];
  createdon: string;
  warehousedetails: any;
  inneridlength: any;
  length: any;
  checkdetails: any=[];
  detailscodeprefix: any;
  NetworkMode: any;
  header: any;
  HeaderPrefix: any;
  txt: any;
  numb: any;
  Header: any;

  constructor(public network:Network,
    public modal:ModalController,
    public api:HhtDatabaseService,
    public loadingservice:LoadercontrollerService,
    public sqlservice:SqlService) { }

  ngOnInit() {
  }
  btnYes(){
    this.loadingservice.present();
    if(this.network.type!="none"&&this.NetworkMode=="online"){
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      var today = new Date();
                var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
                var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
                console.log(date + ' '+ time);
                this.createdon=date + ' '+ time;
                let dataserver={
                  Header:this.header,
                  OuterId:this.value1,
                  PalletId:this.bottompalletId,
                  PickDateTime:this.createdon,
                  UserName:this.userlogindetails.UserName,
                  WareHouseId:this.warehousedetails.Wid,
                  StoreLocation:this.warehousedetails.StoreLocation
                }
                this.api.saveprocesspalletmain(dataserver).subscribe((resfinal:any)=>{
                  console.log(resfinal);
                  // alert("saved...");
                  let IsUpdated=1;
      let outerid=this.bottompalletId;
      var today = new Date();
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      console.log(date + ' '+ time);
      this.createdon=date + ' '+ time;
      this.sqlservice.inserttblpalletmain(this.header,this.createdon,outerid,this.warehousedetails.Wid,this.userlogindetails.UserName,this.warehousedetails.StoreLocation,IsUpdated).then((res:any)=>{
        debugger;
        console.log(res);
        console.log(res.insertId);
        // let header=res.insertId;
        for(let i=0;i<this.value1.length;i++){
          console.log(this.value1[i],(i+1));
            this.sqlservice.inserttblPalletDetails(this.header,this.value1[i],(i+1)).then((res:any)=>{
            })
            if((i+1)==this.value1.length){
              this.loadingservice.dismiss();
              this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
               
              localStorage.removeItem("palletdatasavedlocal");  
              this.modal.dismiss({ 
                'dismissed': true,
                componentProps: { clearouterid: "true" },
             
              });         
            }
          }
        
      }) 
                 
                },err=>{
                  this.loadingservice.dismiss();
                  alert("Please Try Again.");
                })
               
      
    
    }else{
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      let IsUpdated=0;
      let outerid=this.bottompalletId; 
      var today = new Date();
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      console.log(date + ' '+ time);
      this.createdon=date + ' '+ time;
      this.sqlservice.inserttblpalletmain(this.header,this.createdon,outerid,this.warehousedetails.Wid,this.userlogindetails.UserName,this.warehousedetails.StoreLocation,IsUpdated).then((res:any)=>{
       debugger; 
        console.log(res);
        console.log(res.insertId);
        //  let header=res.insertId; 
          for(let i=0;i<this.value1.length;i++){
            this.sqlservice.inserttblPalletDetails(this.header,this.value1[i],(i+1)).then((res:any)=>{
            })
            if((i+1)==this.value1.length){
              // alert("saved..."); 
              this.loadingservice.dismiss();              
              localStorage.removeItem("palletdatasavedlocal");                  
              this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
                 
              this.modal.dismiss({ 
                'dismissed': true,
                componentProps: { clearouterid: "true" },
                 
              }); 
            }
          }
        })
       
    }
  }
  btnNo(){  
    this.modal.dismiss({ 
      'dismissed': true
    }); 
  }
  ionViewWillEnter(){
   
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.inneridlength=JSON.parse(this.value);
    this.length=this.inneridlength.length;  
    for(let i=0;i<this.length;i++){
      this.value1.push(this.inneridlength[i].palletid);
      console.log(this.value1);
    }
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
    this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
      this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
      this.Header=warehousedata.rows.item(0).Header;
      this.header=this.HeaderPrefix+this.Header;   
    })
  }
}
