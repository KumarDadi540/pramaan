import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { SqlService } from '../../services/sql.service';
import { ReplacedetailPage } from '../replacedetail/replacedetail.page';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-replacements',
  templateUrl: './replacements.page.html',
  styleUrls: ['./replacements.page.scss'],
})
export class ReplacementsPage implements OnInit {
SapId:string='';
  replacementres: any;
  OutBoundDetails: any;
  warehousedetails: any;
  HeaderPrefix: any;
  Header: any;
  header: any;
  checkdetails: any=[];
  NetworkMode: any;
  detailscodeprefix: any;
  OutBoundDetails1: any=[];
  show: boolean;
  casecount: number=0;
  Palletcount: number=0;
  replacedetailsdata: any=[];
  userlogindetails: any;
  createdon: string;
  itemid: any;
  constructor(public router:Router,
    public sqlservice:SqlService,
    public Modal:ModalController,
    public api:HhtDatabaseService) { 

    }

  ngOnInit() {
  }
  btnExit(){
    this.router.navigate(['/stock-management'])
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
  this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
    this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
    this.Header=warehousedata.rows.item(0).Header; 
  })
  }
  checksapid(){ 
    if(this.SapId!=''){
      //step1: checking sapid in outbounddetails and main table
      console.log(this.SapId,"SapId");
      this.api.replacementsouterid({
        SapId:this.SapId
      }).subscribe((ressap:any)=>{
        if(ressap.status=="success"){
          this.api.replacementsOutBoundDetails({
            SapId:this.SapId,
            // WareHouseId:"A901"
            WareHouseId:this.warehousedetails.Wid
          }).subscribe((res:any)=>{
            localStorage.removeItem("replacedetails");
            console.log(res.Data,"res");
            if(res.Data!=undefined){
              this.OutBoundDetails=res.Data[0].outbound.OutBoundDetailsData;
              console.log(this.OutBoundDetails);
              this.casecount=0;
              this.Palletcount=0;
              //step2: finding case and pallet count
              for(let i=0;i<this.OutBoundDetails.length;i++){
                console.log("OuterIdType","1","case")
                if(this.OutBoundDetails[i].OuterIdType=="1"){
                  this.casecount++;
                }else{
                  this.Palletcount++;
                }
              }
              // setp3: adding default Rtype value isnull to utbounddetails data
              this.OutBoundDetails1=[];
              for (let data of this.OutBoundDetails){
                data["RType"]='';
                console.log(data);
                this.OutBoundDetails1.push(data);
                console.log(this.OutBoundDetails1);
              }
              this.show=true;
            }else{
              alert(res.message);
              this.SapId='';
            }
            
    
          })
        }else{
          alert("Data Already Exists");
          this.SapId='';
        }
      })
     
    }else{
      alert("Please Enter SapId.");
    }
   
  }
  selectdataofoption(ev,i,data){
    console.log(ev); 
    console.log(i); 
    console.log(data); 
    console.log(this.OutBoundDetails1);
    let index=i;
    if(ev.detail.value=="Damage"){
       this.OutBoundDetails1[i].RType=1;
       console.log(this.OutBoundDetails1[i]);
       this.opendetailbox(this.OutBoundDetails1[i]);
    }else{
      this.OutBoundDetails1[i].RType='';
      const items = JSON.parse(localStorage.getItem('replacedetails'));
      const filtered = items.filter(item => item.StoredOuterId !== this.OutBoundDetails1[i].OuterId);
      localStorage.setItem('replacedetails', JSON.stringify(filtered));
      this.replacedetailsdata=JSON.parse(localStorage.getItem("replacedetails"));
     
      console.log(this.OutBoundDetails1[i]);

    }
}
  async opendetailbox(data){
    const modal = await this.Modal.create({
      component:ReplacedetailPage,
      cssClass:'alertpalletbounddetails', 
      backdropDismiss:false,
      componentProps: { Data:data}
     })
    let dataReturned;
    //ondismiss parent page refresh  
     modal.onDidDismiss().then((modalData:any) => {   
          console.log(modalData);
          dataReturned = modalData.data;        
          console.log(dataReturned.dismissed);   
          this.replacedetailsdata=JSON.parse(localStorage.getItem("replacedetails"));
              
          if(modalData.data.componentProps.notopen!="true"){
            
          }else{

          }
          // this.ionViewWillEnter();
    });
    modal.present();
  }

  async btnSubmit(){
    let Rtypecount=0;
    console.log(this.OutBoundDetails1);
    for(let i=0;i<this.OutBoundDetails1.length;i++){
      if(this.OutBoundDetails1[i].RType==1){
        Rtypecount++;
      }
      if((i+1)==this.OutBoundDetails1.length){
       if(this.replacedetailsdata.length==Rtypecount){

        console.log(this.replacedetailsdata.length);
        if(this.replacedetailsdata.length>0){
        let j=this.OutBoundDetails1.length;
    
         for(let k=0;k<j;k++){
          let headernew= this.Header;
          headernew=headernew+k;
          console.log(headernew);
          this.header=this.HeaderPrefix+headernew; 
          console.log(this.header,"this.headerthis.headerthis.header");
           alert(this.header);
          await this.btnUpload(this.OutBoundDetails1[k],this.header);
          if((k+1)==j){
            this.sqlservice.updatecompanies(headernew+1,this.warehousedetails.Wid);
           alert("Data Submitted.");
           this.SapId='';
           this.OutBoundDetails1=[];
           this.show=false;
           this.replacedetailsdata=[];
           localStorage.removeItem("replacedetails");
           this.ionViewWillEnter();     
          }
          }
        }else{
          alert("please select data.");
        }

       }else{
         alert("Please Enter Damaged OuterId.");
       }
      }
    }
   
  }
  async btnUpload(data,header){   
    if(await data.RType==1){
      this.replacedetailsdata.map((e:any)=>{
        if(e.StoredOuterId==data.OuterId){          
          this.api.replacementsreplacements({
           SapId:this.SapId,
           OuterId:data.OuterId,
           zType:'1',
           DamagedId:e.NewOuterId
          }).subscribe((res:any)=>{
            console.log(res,"res");
            if(res.status=="success"){
              this.api.replacementsfinditemid({
                Id:data.OuterId,
                // WareHouseId:'A901'
                WareHouseId:this.warehousedetails.Wid
                
              }).subscribe((resinbound:any)=>{
                console.log(resinbound,"resinbound");
                if(resinbound.status=='success'){
                  this.itemid=resinbound.Data[0].ItemId;
                  alert(header)
  
              this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
              let outerid=data.OuterId;
              let itemid=resinbound.Data[0].ItemId;
              var today = new Date();        
              var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
              var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
              console.log(date + ' '+ time);
              this.createdon=date + ' '+ time;
              let dataserver={
              Header:header,
              Itemid:itemid,
              PickDate:this.createdon,
              OuterId:outerid,
              UserName:this.userlogindetails.UserName,
              WareHouseId:this.warehousedetails.Wid,
              StoreLocation:this.warehousedetails.StoreLocation,
              InnerId:[data.OuterId]
              }
              console.log(dataserver,"dataserver")
              this.api.replacementsinbound(dataserver).subscribe((resi:any)=>{
               console.log(resi,"resi");
              })
                }
              })
            }
    
          })
        }
      })
     
    }else{

    }
  }
}
