import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { SqlService } from '../../services/sql.service';
import { ModalController } from '@ionic/angular'; 
import { Network } from '@ionic-native/network/ngx';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { EventsService } from 'src/app/services/events.service';

@Component({
  selector: 'app-addpalletdetails',
  templateUrl: './addpalletdetails.page.html',
  styleUrls: ['./addpalletdetails.page.scss'],
})
export class AddpalletdetailsPage implements OnInit {
  @ViewChild('input') myInput ;
  palletform:FormGroup;
  palletiddata: any;
  palletidpushtoarray: any=[];
  checkdetails: any=[];
  detailscodeprefix: any;
  warehousedetails: any;
  ItemCodePrefix: any;
  InnerIdPrefix: any;
  OuterIdPrefix: any;
  InnerIdStartNumber: any;
  InnerIdEndNumber: any;
  OuterIdStartNumber: any;
  OuterIdEndNumber: any;
  submitted: boolean;
  NetworkMode: any;

  keyboardhide: string;
  hideinput: boolean=true;
  constructor(public formBuilder:FormBuilder,
    public Modal:ModalController,
    public network:Network,
    public api:HhtDatabaseService,
      
    public Event:EventsService,
    public sqlservice:SqlService) {
    this.palletform = this.formBuilder.group({      
      palletid: ['', Validators.required]
    })
   }

  ngOnInit() {
  }
  submit(){
     console.log(this.palletform.value.palletid);
     let str = this.palletform.value.palletid; 
     str = str.substring(this.OuterIdPrefix.length);
     console.log(str);

     let  whole = this.palletform.value.palletid;
     let whole1 = whole.substring(0, this.OuterIdPrefix.length);
     console.log(whole1);
     
    this.submitted=true;
    if(this.palletform.valid){
    //  if(whole1.toLowerCase()==this.OuterIdPrefix.toLowerCase()||whole1.toUpperCase()==this.OuterIdPrefix.toUpperCase()){ 
       if(this.network.type!="none"&&this.NetworkMode=="online"){
 
  //  checking damage or lost outerid server api
      this.api.checkpalletiddamage({OuterId:this.palletform.value.palletid}).subscribe((resDL:any)=>{
        console.log(resDL);
        if(resDL.message=="pallet a damaged / lost case"){
            this.api.checkpalletidinboundmain({OuterId:this.palletform.value.palletid}).subscribe((resinbound:any)=>{
            console.log(resinbound);
              if(resinbound.message=="OuterId already exists"){
            //  if(resinbound.records[0].ProductName!=undefined||resinbound.records[0].ProductName!=''||resinbound.records[0].ProductName!=null){
              this.api.checkpalletidinpalletdetails({OuterId:this.palletform.value.palletid}).subscribe((resdetail:any)=>{
              console.log(resdetail);
              if(resdetail.message=="This OuterId not utilized for another pallet"){
                  this.api.checkpalletidinoutbound({tbInnerId:this.palletform.value.palletid}).subscribe((resinbd:any)=>{
                    console.log(resinbd);
                    if(resinbd.message=="this case is not exists in outbound entries."){
                      this.api.checkpalletidpalletmain({OuterId:this.palletform.value.palletid}).subscribe((resbreakages:any)=>{
                        console.log(resbreakages);
                        if(resbreakages.message!="PalletId already exists"){
        
                       // offline checking code
    //checking outerid  should be greaterthan outeridstartnumber and lessthan outeridendnumber
    if(str>this.OuterIdStartNumber&&str<this.OuterIdEndNumber){
      //checking palletid is damaged or lost
     
       this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletform.value.palletid).then((resrtype:any)=>{
         console.log(resrtype);
         console.log(resrtype.rows.length)
         if(resrtype.rows.length=="0"){
           //here checking tblbreakages
           debugger;
           this.sqlservice.gettblBreakages(this.palletform.value.palletid).then((resbreakage:any)=>{
            console.log(resbreakage.rows.length)
            if(resbreakage.rows.length=="0"){  
              debugger;        
                   // check palletdetails table(if exisits show alert);
                   // check palletid is available in tblinboundmain if exists continue the process else show alert
                   this.sqlservice.getPalletDetails(this.palletform.value.palletid).then((res:any)=>{
                   console.log(res.rows.length);
                   debugger;
                    if(res.rows.length=="0"){
                      debugger;
                       //check outer id is available in tbloutbounddetails if exists restrict 
                       this.sqlservice.gettblOutBoundDetail(this.palletform.value.palletid).then(async(outboundres:any)=>{
                         if(outboundres.rows.length=="0"){        
                         
                             let productname=resinbound.records[0].ProductName;
                             this.palletiddata=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                             if(this.palletiddata==null||this.palletiddata==''||this.palletiddata==undefined){
                               let data= {palletid:this.palletform.value.palletid,ProductName:productname};         
                               this.palletidpushtoarray.push(data);
                               localStorage.setItem("palletdatasavedlocal",JSON.stringify(this.palletidpushtoarray))
                               this.Modal.dismiss({ 
                                 'dismissed': true,
                                 componentProps: { notopen: "false" },
                               });    
                             }else{            
                               let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"))
                               console.log(countinnerid);
                               let ismatch=0;
                               for(let i=0;i<countinnerid.length;i++){
                                 console.log(countinnerid[i])
                                 if(countinnerid[i].palletid==this.palletform.value.palletid){
                                   ismatch=1;
                                 }
                                 if((i+1)==countinnerid.length){
                                   if(ismatch==1){
                                     alert("please enter different outerid.");
                                     this.palletform.controls['palletid'].reset();
                                 }else{
                                 let newpalletidarray:any=[]
                                 for(let i = 0; i<countinnerid.length;i++){
                                   newpalletidarray.push(countinnerid[i])
                                 }
                                 let data= {palletid:this.palletform.value.palletid,ProductName:productname};         
                                 newpalletidarray.push(data);
                                 console.log(newpalletidarray); 
                                 localStorage.setItem("palletdatasavedlocal",JSON.stringify(newpalletidarray));
                                 this.Modal.dismiss({ 
                                   'dismissed': true,
                                   componentProps: { notopen: "false" },
                                 });
                                   }
                                 }
                               }
                           
                           }
                            
           
                         }else{
                           alert("PalletId Already Exists in TblOutBoundMainDetails.");
                           this.palletform.controls['palletid'].reset();
                           
                         }
                       })
                               
                      
                 }else{
                     alert("PalletId Already Exist.");
                     this.palletform.controls['palletid'].reset();
                 }
                   }) 
             }else{
               alert("Pallet Id already Used in Tblbreakages.");
               this.palletform.controls['palletid'].reset();
             }        
         })
  
         }else{
            alert("Damaged/Lost PalletId.Please change PalletId.");
            this.palletform.controls['palletid'].reset();
         }
       })
       
  
      }else{
       alert("OuterId should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
       this.palletform.controls['palletid'].reset();
      }
                       
                          
                        }else{
                          alert(resbreakages.message);
                          this.palletform.controls['palletid'].reset();
                        }
                      })
                    }else{
                      alert(resinbd.message);
                      this.palletform.controls['palletid'].reset();
                    }
                  
                  })
                }else{
                  alert(resdetail.messgae);
                  this.palletform.controls['palletid'].reset();
                }
              
              })
            }else{
              alert(resinbound.message);
              this.palletform.controls['palletid'].reset();
            }
          }) 
        }else{
          alert(resDL.message);
          this.palletform.controls['palletid'].reset();
        }
      
      })
       }else{
       //checking outerid  should be greaterthan outeridstartnumber and lessthan outeridendnumber
        if(str>this.OuterIdStartNumber&&str<this.OuterIdEndNumber){
        //checking palletid is damaged or lost
        this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletform.value.palletid).then((resrtype:any)=>{
          console.log(resrtype);
          if(resrtype.rows.length=="0"){
            //here checking tblbreakages
            this.sqlservice.gettblBreakages(this.palletform.value.palletid).then((resbreakage:any)=>{
              if(resbreakage.rows.length=="0"){          
                    // check palletdetails table(if exisits show alert);
                    // check palletid is available in tblinboundmain if exists continue the process else show alert
                    this.sqlservice.getPalletDetails(this.palletform.value.palletid).then((res:any)=>{
                      if(res.rows.length=="0"){
                      this.sqlservice.gettblinBoundMain(this.palletform.value.palletid).then((res1:any)=>{
                      if(res1.rows.length=="0"){
                        alert("Pallet Id not exists in tblinboundmain.");
                        this.palletform.controls['palletid'].reset();
                      }else{
                        //check outer id is available in tbloutbounddetails if exists restrict 
                        this.sqlservice.gettblOutBoundDetail(this.palletform.value.palletid).then(async(outboundres:any)=>{
                          if(outboundres.rows.length=="0"){         
                            this.sqlservice.gettblproductsbyproductid(res1.rows.item(0).ItemId).then((resproducts:any)=>{
                              console.log(resproducts.rows.item(0).ProductName,"resproducts");
                              let productname=resproducts.rows.item(0).ProductName;
                              this.palletiddata=JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                              if(this.palletiddata==null||this.palletiddata==''||this.palletiddata==undefined){
                                let data= {palletid:this.palletform.value.palletid,ProductName:productname};         
                                this.palletidpushtoarray.push(data);
                                localStorage.setItem("palletdatasavedlocal",JSON.stringify(this.palletidpushtoarray))
                                this.Modal.dismiss({ 
                                  'dismissed': true,
                                  componentProps: { notopen: "false" },
                                });    
                              }else{            
                                let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"))
                                console.log(countinnerid);
                                let ismatch=0;
                                for(let i=0;i<countinnerid.length;i++){
                                  console.log(countinnerid[i])
                                  if(countinnerid[i].palletid==this.palletform.value.palletid){
                                    ismatch=1;
                                  }
                                  if((i+1)==countinnerid.length){
                                    if(ismatch==1){
                                      alert("please enter different outerid.");
                                      this.palletform.controls['palletid'].reset();
                                  }else{
                                  let newpalletidarray:any=[]
                                  for(let i = 0; i<countinnerid.length;i++){
                                    newpalletidarray.push(countinnerid[i])
                                  }
                                  let data= {palletid:this.palletform.value.palletid,ProductName:productname};         
                                  newpalletidarray.push(data);
                                  console.log(newpalletidarray); 
                                  localStorage.setItem("palletdatasavedlocal",JSON.stringify(newpalletidarray));
                                  this.Modal.dismiss({ 
                                    'dismissed': true,
                                    componentProps: { notopen: "false" },
                                  });
                                    }
                                  }
                                }
                            
                            }
                              }) 
            
                          }else{
                            alert("PalletId Already Exists in TblOutBoundMainDetails.");
                            this.palletform.controls['palletid'].reset();
                            
                          }
                        })
                                
                      }
                  }) 
                  }else{
                      alert("PalletId Already Exists");
                      this.palletform.controls['palletid'].reset();
                  }
                    }) 
              }else{
                alert("Pallet Id already Used in Tblbreakages.");
                this.palletform.controls['palletid'].reset();
              }        
          })

          }else{
              alert("Damaged/Lost PalletId.Please change PalletId.");
              this.palletform.controls['palletid'].reset();
          }
        })
        

        }else{
        alert("OuterId should be greater than InnerIdStartNumber and less than InnerIdEndNumber");
        this.palletform.controls['palletid'].reset();
        }
       }
      // }
      // else{
      //  alert("OuterId Prefix Not Matched.");
      //  this.palletform.controls['palletid'].reset();
      // }
    }else{
     alert("Please enter OuterId");
     return false;
    }    

     
    
    
  
  
  }
  close(){ 
    this.Modal.dismiss({ 
      'dismissed': true,
      componentProps: { notopen: "true" },
  
    }); 
  }
  ionViewWillEnter(){
    console.log(this.network.type);
    setTimeout(() => {
      this.myInput.setFocus();     
    }, 500);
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

  inneridprefixchecking(ev){
     console.log(ev.detail.value);
     console.log(ev.detail.value.length); 
     if(ev.detail.value.length==1){

     }
  }

}
