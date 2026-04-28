import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Network } from '@ionic-native/network/ngx';
import { IonButton, ModalController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { SqlService } from '../../services/sql.service';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-saveinbounddetails',
  templateUrl: './saveinbounddetails.page.html',
  styleUrls: ['./saveinbounddetails.page.scss'],
})
export class SaveinbounddetailsPage implements OnInit {
  @Input() value: any;
  @Input() data: any;
  @Input() outerid: any;
  @ViewChild(IonButton) button;

  userlogindetails: any;
  warehousedetails: any;
  createdon: string;
  value1: any=[];
  inneridlength: any;
  length: any;
  checkdetails: any=[];
  detailscodeprefix: any;
  NetworkMode: any;
  HeaderPrefix: any;
  header: string="";
  txt: any;
  numb: any;
  Header: any;
  constructor(public network:Network,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loadingservice:LoadercontrollerService,
    public modal:ModalController) { 
     
    }

  ngOnInit() {
  }
  btnYes(){
    this.loadingservice.present();
    if(this.network.type!="none"&&this.NetworkMode=="online"){
     
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      let outerid=this.outerid;
      let itemid=localStorage.getItem("productid");
      var today = new Date();        
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      console.log(date + ' '+ time);
      this.createdon=date + ' '+ time;
      let dataserver={
      Header:this.header,
      Itemid:itemid,
      PickDate:this.createdon,
      OuterId:outerid,
      UserName:this.userlogindetails.UserName,
      WareHouseId:this.warehousedetails.Wid,
      StoreLocation:this.warehousedetails.StoreLocation,
      InnerId:this.value1
      }
      console.log(dataserver);
      debugger;
      this.api.checkinboundmain(dataserver).subscribe((resfromserver)=>{
      console.log(resfromserver);
      let IsUpdated=1;
     
      debugger;
      this.sqlservice.inserttblInBoundMain(this.header,itemid,outerid,this.warehousedetails.Wid,this.userlogindetails.UserName,this.warehousedetails.StoreLocation,IsUpdated).then((res:any)=>{
        debugger;
        console.log(res);
        console.log(res.insertId);
        // let header=res.insertId;
        for(let i=0;i<this.value1.length;i++){
          console.log(this.header,this.value1[i],(i+1));
            this.sqlservice.inserttblInBoundDetail(this.header,this.value1[i],(i+1)).then((res:any)=>{
            }).catch((err:any)=>{
              console.log(err)
            })
            if((i+1)==this.value1.length){
              this.loadingservice.dismiss();
              this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
              let sessioncount=Number(this.data)+1;
              console.log(sessioncount); 
              localStorage.removeItem("inneridSavedLocal");  
              localStorage.setItem("sessioncount",JSON.stringify(sessioncount));
              this.modal.dismiss({ 
                'dismissed': true,
                componentProps: { clearouterid: "true" },
              });          
            }
          }
        
      }).catch((err:any)=>{
        console.log(err)
      }) 
      
      },err=>{
        this.loadingservice.dismiss();
        alert("Please Try Again.");
      })   
     
    
    }else{
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      let IsUpdated=0;
      let outerid=this.outerid;
      let itemid=localStorage.getItem("productid");
      debugger;
      this.sqlservice.inserttblInBoundMain(this.header,itemid,outerid,this.warehousedetails.Wid,this.userlogindetails.UserName,this.warehousedetails.StoreLocation,IsUpdated).then((res:any)=>{
       debugger; 
        console.log(res);
        console.log(res.insertId);
        //  let header=res.insertId; 
          for(let i=0;i<this.value1.length;i++){
            debugger;
            this.sqlservice.inserttblInBoundDetail(this.header,this.value1[i],(i+1)).then((res:any)=>{
            }).catch((err:any)=>{
              console.log(err)
            })
            if((i+1)==this.value1.length){
              // alert("saved...");
              this.loadingservice.dismiss();
              let sessioncount=Number(this.data)+1;
              console.log(sessioncount);  
              localStorage.removeItem("inneridSavedLocal");                  
              localStorage.setItem("sessioncount",JSON.stringify(sessioncount));
             this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
              this.modal.dismiss({ 
                'dismissed': true,
                componentProps: { clearouterid: "true" },
                 
              }); 
            }
          }
      
      
       
      }).catch((err:any)=>{
        console.log(err);
      })
    }
  } 
  btnNo(){  
    this.modal.dismiss({ 
      'dismissed': true,
      componentProps: { Notopenionviewwillenter: "true" },
                 

    }); 
  }
  ionViewWillEnter(){
    // this.button.el.focus();

    
   console.log(JSON.parse(this.value));
   this.inneridlength=JSON.parse(this.value);
   this.length=this.inneridlength.length;   
   console.log(this.length,"this.value.length");
   console.log(this.network.type); 
  this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  console.log(this.warehousedetails,"this.warehousedetails")
  for(let i=0;i<this.length;i++){
    this.value1.push(this.inneridlength[i].innerid);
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
   
    // this.txt = this.HeaderPrefix;
    // this.numb = this.txt.match(/\d/g);
    // this.numb = this.numb.join("");
    // console.log(this.numb);
    // this.header=this.numb;
    console.log(this.header+1);
  })


  
  }
}
