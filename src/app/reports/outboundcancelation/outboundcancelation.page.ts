import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { SqlService } from '../../services/sql.service';
import { Network } from '@ionic-native/network/ngx';
import { AlertController } from '@ionic/angular';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';

@Component({
  selector: 'app-outboundcancelation',
  templateUrl: './outboundcancelation.page.html',
  styleUrls: ['./outboundcancelation.page.scss'],
})
export class OutboundcancelationPage implements OnInit {
  warehousedetails: any;
  data: any=[];
  data1: any;
  show: boolean=false;
  devicemode: any;
  sapid:string='';
  constructor(public api:HhtDatabaseService,
    public router:Router,public network:Network,
    public alertController:AlertController,
    public loaderservice:LoadercontrollerService,
    public sqlservice:SqlService) { }

  ngOnInit() {
  } 
  CheckSapid(data){
    console.log(data);
    this.loaderservice.present();
    if(data==''){
      alert("Please Enter SAPID.");
      this.loaderservice.dismiss();
    }else{
      if(this.network.type=="none"){
        this.sqlservice.outBoundcancelationgetdata(this.warehousedetails.Wid,data).then((res:any)=>{
          if(res.rows.length=="0"){
            this.loaderservice.dismiss();
            alert("no information found.");
            this.show=false;
            this.data1='';
          }else{
            this.data=[];
            this.show=true;
            for(let i=0;i<res.rows.length;i++){
              this.data.push(res.rows.item(i));
              if((i+1)==res.rows.length){
                this.loaderservice.dismiss();
               this.data1=this.data;
              
              }
            }
          }
        })
      }else{
        this.api.outboundcancelationdata({
          WareHouseId:this.warehousedetails.Wid,
          SapId:data     
        }).subscribe((res:any)=>{
          console.log(res);
          if(res.status=="success"){
            this.show=true;
            this.data1=res.tblOutBoundMainData;
            this.loaderservice.dismiss();
          }
          else{
            this.show=false;
            this.data1='';
            this.loaderservice.dismiss();
            alert("No information found.");
          }
        })
      }
    }

  }
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  
  }
   
  removeItem(data){
    if(this.network.type=="none"){
      this.sqlservice.outBoundcancelationdelete1(data.Header).then((res:any)=>{
        this.sqlservice.outBoundcancelationdelete(data.Header).then((res1:any)=>{
            const idToRemove = data.Header;          
            const filteredPeople = this.data1.filter((item) => item.Header !== idToRemove);
            console.log(filteredPeople);
            this.data1=filteredPeople;
          })
      })
    }else{
      this.api.deleteoutbound({
        SapId:data.SapId,
        Header:data.Header
      }).subscribe((res:any)=>{
        let header=data.Header;
      console.log(res);
      const idToRemove = data.Header;          
      const filteredPeople = this.data1.filter((item) => item.Header !== idToRemove);
      console.log(filteredPeople);
      this.data1=filteredPeople;
      // deleting local data also
      this.sqlservice.outBoundcancelationdelete1(header).then((res:any)=>{
        this.sqlservice.outBoundcancelationdelete(header).then((res1:any)=>{
        })
      })
      // end local data delete
      })
    }
  }
  btnExit(){
    this.router.navigate(["/dashboard"]);
  }
  async removeItem1(data){
    const alert = await this.alertController.create({ 
      header:'OutBound.',
      message: 'Are You Delete?', 
      buttons: [{ 
        text: 'No' 
      }, {
        text: 'Yes', 
        handler: () => {
         this.removeItem(data);
        }
      }]
      }); 
      await alert.present();
  }
}
