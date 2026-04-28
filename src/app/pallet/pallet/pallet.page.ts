import { Component, OnInit } from '@angular/core';
import { AddpalletdetailsPage } from '../addpalletdetails/addpalletdetails.page';
import { ModalController } from '@ionic/angular';
import { SavepalletdetailsPage } from '../savepalletdetails/savepalletdetails.page';
import { SqlService } from '../../services/sql.service';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { EventsService } from 'src/app/services/events.service';

@Component({
  selector: 'app-pallet',
  templateUrl: './pallet.page.html',
  styleUrls: ['./pallet.page.scss'],
})
export class PalletPage implements OnInit {
  palletcount:any;
  warehousedetails: any;
  checkdetails: any=[];
  detailscodeprefix: any;
  ItemCodePrefix: any;
  InnerIdPrefix: any;
  OuterIdPrefix: any;
  InnerIdStartNumber: any;
  InnerIdEndNumber: any;
  OuterIdStartNumber: any;
  OuterIdEndNumber: any;
  palletdatasavedlocal: any;
  palletdatasavedlocallength1: number;
  palletdatasavedlocallength: any;
  palletidchecking: string='';
  value: string[];
  myDate: any;
  removeinnerid: any;
  NetworkMode: any;
  hideinput: boolean=true;
  keyboardhide: string;
  sessioncount1:any;
  constructor(public Modal:ModalController,
    public router:Router,
    public network:Network,
    public api:HhtDatabaseService,
    public Event:EventsService,
    public sqlservice:SqlService) { }

  ngOnInit() {
    this.api.checkpalletidinboundmain({OuterId:"100002"}).subscribe((resinbound:any)=>{
      console.log(resinbound);
    })
  }
  btnNew(){
    localStorage.removeItem("palletdatasavedlocal");
    this.palletdatasavedlocal=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
    if( this.palletdatasavedlocal==null||  this.palletdatasavedlocal==''|| this.palletdatasavedlocal==undefined){
      this.palletdatasavedlocallength1=0;
    }else{
      this.palletdatasavedlocallength=this.palletdatasavedlocal.length;
      console.log(this.palletdatasavedlocallength1);
      if(this.palletdatasavedlocallength==null||this.palletdatasavedlocallength==undefined||this.palletdatasavedlocallength==''){
        this.palletdatasavedlocallength1=0;
      }else{
        this.palletdatasavedlocallength1=this.palletdatasavedlocallength;
      }
    }
  }
   async btnSave(data){
    this.palletdatasavedlocal=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
    if( this.palletdatasavedlocal==null||  this.palletdatasavedlocal==''|| this.palletdatasavedlocal==undefined){
   alert("please add Outerid's data.");
    }else{
      if(this.palletidchecking!=""){
        let str = this.palletidchecking; 
        str = str.substring(this.OuterIdPrefix.length);
        console.log(str); 
        let  whole = this.palletidchecking;
        let whole1 = whole.substring(0,this.OuterIdPrefix.length);
        console.log(whole1);
        if(whole1.toLowerCase()==this.OuterIdPrefix.toLowerCase()||whole1.toUpperCase()==this.OuterIdPrefix.toUpperCase()){ 
     
        if(this.network.type!="none"&& this.NetworkMode=="online"){
       //checking outeridin inboundmain table if it is present show error
       this.api.checkingouteridinpallet({OuterId:this.palletidchecking}).subscribe((resfrominboundnew:any)=>{
         if(resfrominboundnew.message=="Data Exist"){
           alert("OuterId Already Exists In InBoundMain Table.");
           this.palletidchecking='';

          }else{
            // checking damage or lost outerid server api
            this.api.checkpalletiddamage({OuterId:this.palletidchecking}).subscribe((resDL:any)=>{
              console.log(resDL);
              if(resDL.message=="pallet a damaged / lost case"){
                
                this.api.checkpalletidinpalletdetails({OuterId:this.palletidchecking}).subscribe((resdetail:any)=>{
                    console.log(resdetail);
                    if(resdetail.message=="This OuterId not utilized for another pallet"){
                      this.api.checkpalletidinoutbound({tbInnerId:this.palletidchecking}).subscribe((resinbd:any)=>{
                        console.log(resinbd);
                        if(resinbd.message=="this case is not exists in outbound entries."){
                          this.api.checkpalletidpalletmain({OuterId:this.palletidchecking}).subscribe((resbreakages:any)=>{
                            console.log(resbreakages);
                            if(resbreakages.message!="PalletId already exists"){

          // here checking outer id  and pallet id don't use same outerid and pallet id 
          let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"))
          console.log(countinnerid);
          let ismatch=0;
          for(let i=0;i<countinnerid.length;i++){
            console.log(countinnerid[i])
            if(countinnerid[i].palletid==this.palletidchecking){
              ismatch=1;
            }
            if((i+1)==countinnerid.length){
              if(ismatch==1){
                alert("please enter different Pallet Id.");
                this.palletidchecking='';
              }else{
                //checking palletid is damaged or lost       
              this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletidchecking).then((resrtype:any)=>{
                console.log(resrtype);
                if(resrtype.rows.length=="0"){
                  //here checking tblbreakages
                  this.sqlservice.gettblBreakages(this.palletidchecking).then((resbreakage:any)=>{
                        if(resbreakage.rows.length=="0"){
                              //here checking entered pallet id should be greater than outeridstart number and less than outeridend number
                        if(str>this.OuterIdStartNumber&&str<this.OuterIdEndNumber){
                              // check palletdetails table(if exisits show alert);       
                        this.sqlservice.getPalletDetails(this.palletidchecking).then(async(res:any)=>{
                          if(res.rows.length=="0"){
                            //check outer id is available in tbloutbounddetails if exists restrict 
              
                            this.sqlservice.gettblOutBoundDetail(this.palletidchecking).then(async(outboundres:any)=>{
                                if(outboundres.rows.length=="0"){
                                  this.sqlservice.GetDataInboundMain(this.palletidchecking).then(async(resinboundnewres:any)=>{
                                    if(resinboundnewres.rows.length=="0"){
                                  
                                const modal = await this.Modal.create({
                                  component:SavepalletdetailsPage,
                                  cssClass:'mastersCreateUser', 
                                  backdropDismiss:false,
                                  componentProps: { value: JSON.stringify(this.palletdatasavedlocal),bottompalletId:this.palletidchecking},

                                })
                                let dataReturned;
                                //ondismiss parent page refresh  
                                modal.onDidDismiss().then((modalData:any) => {   
                                      console.log(modalData);
                                      dataReturned = modalData.data;        
                                      console.log(dataReturned.dismissed); 
                                      this.ionViewWillEnter();
                                      if(modalData.data.componentProps.clearouterid=="true"){
                                        this.palletidchecking='';
                                        this.btnAdd();
                                      }
                                      
                                      });
                                modal.present();
                                    }else{
                                      alert("OuterId already used in InboundMain.");
                                      this.palletidchecking='';
                                    }
                                  })  
                            
                                }else{
                                alert("PalletId Already Exists in TblOutBoundMainDetails.");
                                this.palletidchecking='';
                                }       
                            })
                          }else{
                        alert("Pallet Id Already Exists");
                        this.palletidchecking='';
                      }
                    })
                  }else{
                    alert("Pallet Id should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
                    this.palletidchecking='';
                      
                  }
            
                        }else{
                          alert("Pallet Id Already Breakaged.");
                          this.palletidchecking='';
                        }        
                  })             
                }else{
                  alert("Damaged/Lost PalletId.Please change PalletId.");
                  this.palletidchecking='';
                }
              })
            }
            }
          }

                            }else{
                              alert(resbreakages.message);
                              this.palletidchecking='';
                            }
                          })
                        }else{
                          alert(resinbd.message);
                          this.palletidchecking='';
                        }
                      
                      })
                    }else{
                      alert(resdetail.messgae);
                      this.palletidchecking='';
                    }
                  
                  })
                // })
              }else{
                alert(resDL.message);
                this.palletidchecking='';
              }
            
            })
          }
       })
        }else{
               // here checking outer id  and pallet id don't use same outerid and pallet id 
      let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"))
      console.log(countinnerid);
        let ismatch=0;
       for(let i=0;i<countinnerid.length;i++){
         console.log(countinnerid[i])
         if(countinnerid[i].palletid==this.palletidchecking){
           ismatch=1;
         }
         if((i+1)==countinnerid.length){
           if(ismatch==1){
             alert("please enter different Pallet Id.");
             this.palletidchecking='';
           }else{
             //checking palletid is damaged or lost       
            this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletidchecking).then((resrtype:any)=>{
              console.log(resrtype);
              if(resrtype.rows.length=="0"){
                //here checking tblbreakages
                this.sqlservice.gettblBreakages(this.palletidchecking).then((resbreakage:any)=>{
                     if(resbreakage.rows.length=="0"){
                            //here checking entered pallet id should be greater than outeridstart number and less than outeridend number
                      if(str>this.OuterIdStartNumber&&str<this.OuterIdEndNumber){
                            // check palletdetails table(if exisits show alert);       
                      this.sqlservice.getPalletDetails(this.palletidchecking).then(async(res:any)=>{
                        if(res.rows.length=="0"){
                          //check outer id is available in tbloutbounddetails if exists restrict 
            
                          this.sqlservice.gettblOutBoundDetail(this.palletidchecking).then(async(outboundres:any)=>{
                            if(outboundres.rows.length=="0"){
                            //checking palletid is present in tablinboundmain table if exists show error
                             this.sqlservice.GetDataInboundMain(this.palletidchecking).then(async(resinboundnewres:any)=>{
                               if(resinboundnewres.rows.length=="0"){
                                 
                              const modal = await this.Modal.create({
                                component:SavepalletdetailsPage,
                                cssClass:'mastersCreateUser', 
                                backdropDismiss:false,
                                componentProps: { value: JSON.stringify(this.palletdatasavedlocal),bottompalletId:this.palletidchecking},
  
                              })
                              let dataReturned;
                              //ondismiss parent page refresh  
                              modal.onDidDismiss().then((modalData:any) => {   
                                    console.log(modalData);
                                    dataReturned = modalData.data;        
                                    console.log(dataReturned.dismissed); 
                                    if(modalData.data.componentProps.clearouterid=="true"){
                                      this.palletidchecking='';
                                      this.btnAdd();
                                    }
                                    this.ionViewWillEnter();
                                       });
                              modal.present();
                          
                               }else{
                                  alert("OuterId already used in InboundMain.");
                                  this.palletidchecking='';    
                               }
                             })
                              }else{
                              alert("Pallet Id Already Exists in TblOutBoundMainDetails.");
                              this.palletidchecking='';
                              }       
                          })
                        }else{
                      alert("Pallet Id Already Exists");
                      this.palletidchecking='';
                    }
                  })
                }else{
                  alert("Pallet Id should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
                  this.palletidchecking=''; 
                }
          
                     }else{
                       alert("Pallet Id Already Breakaged.");
                       this.palletidchecking='';
                     }        
                })             
              }else{
                alert("Damaged/Lost PalletId.Please change PalletId.");
                this.palletidchecking='';
              }
            })
          }
         }
       }
  
        
        }
      }else{
        alert("Invalid Input Check Once.");
        this.palletidchecking='';
      }
      }else{
        alert("Please Enter Pallet Id.");
      }
    }
 
  }
  btnExit(){
    this.router.navigate(['/dashboard'])

  }
  palletIdchecking(ev){
    let palletid=ev.detail.value;
     if(palletid==""||palletid==null||palletid==undefined){
      this.palletidchecking="";
      console.log(this.palletidchecking);     
    }else{
      this.palletidchecking=ev.detail.value;
      console.log(this.palletidchecking);   
    }
  }
  async btnAdd(){
    
    const modal = await this.Modal.create({
      component:AddpalletdetailsPage,
      cssClass:'alertinbounddetails', 
      backdropDismiss:false
    })
    let dataReturned;
    //ondismiss parent page refresh  
    modal.onDidDismiss().then((modalData:any) => {   
          console.log(modalData);
          dataReturned = modalData.data;        
          console.log(dataReturned.dismissed); 
          this.ionViewWillEnter(); 
          if(modalData.data.componentProps.notopen=="false"){
             this.btnAdd();
          }                            
    });
    modal.present()
  }
  btnRemove(){
    if(this.removeinnerid!=''){
      console.log(this.removeinnerid);
      const items = JSON.parse(localStorage.getItem('palletdatasavedlocal'));
      const filtered = items.filter(item => item.palletid !== this.removeinnerid);
      localStorage.setItem('palletdatasavedlocal', JSON.stringify(filtered));
      this.palletdatasavedlocal=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
      if( this.palletdatasavedlocal==null||  this.palletdatasavedlocal==''|| this.palletdatasavedlocal==undefined){
        this.palletdatasavedlocallength1=0;
      }else{
        this.palletdatasavedlocallength=this.palletdatasavedlocal.length;
        console.log(this.palletdatasavedlocallength1);
        if(this.palletdatasavedlocallength==null||this.palletdatasavedlocallength==undefined||this.palletdatasavedlocallength==''){
          this.palletdatasavedlocallength1=0;
        }else{
          this.palletdatasavedlocallength1=this.palletdatasavedlocallength;
        }
      }
    }else{
      alert("please select data to remove.")
    }
   
  }
  ionViewWillEnter(){
    console.log(this.network.type);
    this.keyboardhide=localStorage.getItem("keyboardenable");
    // alert(this.keyboardhide);
    // alert(this.keyboardhide);
    if(this.keyboardhide==null||this.keyboardhide==undefined||this.keyboardhide==''){
      this.hideinput=true; 
    }else{
       if(this.keyboardhide=="Yes"){
      this.hideinput=true;       
 
    }else{
      this.hideinput=false;
     }
    }
     this.Event.getObservable().subscribe((data) => {
      console.log('Data received', data);
      if(data.keyboardenable=="Yes"){
        this.hideinput=true
      }else{
        // this.hideinput=false;
      }
    })
    this.myDate = new Date().toString();
    this.palletdatasavedlocal=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
    if( this.palletdatasavedlocal==null||  this.palletdatasavedlocal==''|| this.palletdatasavedlocal==undefined){
      this.palletdatasavedlocallength1=0;
    }else{
      this.palletdatasavedlocallength=this.palletdatasavedlocal.length;
      console.log(this.palletdatasavedlocallength1);
      if(this.palletdatasavedlocallength==null||this.palletdatasavedlocallength==undefined||this.palletdatasavedlocallength==''){
        this.palletdatasavedlocallength1=0;
      }else{
        this.palletdatasavedlocallength1=this.palletdatasavedlocallength;
      }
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
              this.ItemCodePrefix=e.ItemCodePrefix;
              this.InnerIdPrefix=e.InnerIdPrefix;
              this.OuterIdPrefix=e.OuterIdPrefix;
              this.InnerIdStartNumber=e.InnerIdStartNumber;
              this.InnerIdEndNumber=e.InnerIdEndNumber;
              this.OuterIdStartNumber=e.OuterIdStartNumber;
              this.OuterIdEndNumber=e.OuterIdEndNumber;
              this.NetworkMode=e.NetworkMode;
          }
        }
      }
    })
    

  }
  selectinnerid(data){
    console.log(data);
    this.palletdatasavedlocal.map(e=>{    
      if(e.palletid==data.palletid){ 
         if(e.selected==true){
          e.selected=false; 
          this.removeinnerid="";
        }
        else{ 
          e.selected=true;  
          this.removeinnerid=e.palletid;  
          // alert(this.removeinnerid)
        }
      }
      else{ 
        e.selected=false; 
        this.removeinnerid=""; 
      }
    })

  }
  clickkeyboard(value){
    // this.keyboardhide="false";
    if(value=="Yes"){
      this.Event.publishSomeData({
        keyboardenable: 'No'
      });
      this.hideinput=false;
      localStorage.setItem("keyboardenable","No");
      this.keyboardhide=localStorage.getItem("keyboardenable"); 
      if(this.keyboardhide=="Yes"){
        this.hideinput=true;  
      }else{
        this.hideinput=false;
      }
    }else{
      this.Event.publishSomeData({
        keyboardenable: 'Yes'
      });
      this.hideinput=true; 
      localStorage.setItem("keyboardenable","Yes");
      this.keyboardhide=localStorage.getItem("keyboardenable"); 
      if(this.keyboardhide=="Yes"){
        this.hideinput=true;  
      }else{
        this.hideinput=false;
      }
    }
   
   
    // console.log(this.keyboardhide);
  }
}
