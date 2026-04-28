import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { SqlService } from 'src/app/services/sql.service';
import { Network } from '@ionic-native/network/ngx';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { EventsService } from '../../services/events.service';

@Component({
  selector: 'app-alertinbounddetails',
  templateUrl: './alertinbounddetails.page.html',
  styleUrls: ['./alertinbounddetails.page.scss'],
})
export class AlertinbounddetailsPage implements OnInit {
  hideinput:boolean=true;
  @Input() repeatcount:any;
  @ViewChild('input') myInput ;
  alertinboundform:FormGroup;
  checkdetails: any=[];
  detailscodeprefix: any;
  ItemCodePrefix: string;
  InnerIdPrefix: any;
  OuterIdPrefix: any;
  InnerIdStartNumber: any;
  InnerIdEndNumber: any;
  OuterIdStartNumber: any;
  OuterIdEndNumber: any;
  inneridLocaldata: any;
  inneridpushtoarray: any=[];
  equaldatafound: boolean;
  warehousedetails: any;
  NetworkMode: any;
  keyboardhide: string;
  constructor(public formBuilder:FormBuilder,
    public sqlservice:SqlService,
    public network:Network,
    public api:HhtDatabaseService,
    public Event:EventsService,
    public Modal:ModalController) { 
    this.alertinboundform = this.formBuilder.group({      
      inboundid: ['', Validators.required]
    })
  }

  ngOnInit() {
  }
 async submit(){   
  
  console.log(this.alertinboundform.value.inboundid);
     let str = this.alertinboundform.value.inboundid; 
     let getlengthouterid=this.InnerIdPrefix.length; 
     str = str.substring(getlengthouterid);
     console.log(str);
     let  whole = this.alertinboundform.value.inboundid;
     let whole1 = whole.substring(0, getlengthouterid);

     console.log(whole1);
    if(whole1.toLowerCase()==this.InnerIdPrefix.toLowerCase()||whole1.toUpperCase()==this.InnerIdPrefix.toUpperCase()){
      if(this.network.type!="none"&&this.NetworkMode=="online"){
      
      
        this.sqlservice.gettblInBoundDetail(this.alertinboundform.value.inboundid).then((res:any)=>{
          if(res.rows.length=="0"){
          if(str>this.InnerIdStartNumber&&str<this.InnerIdEndNumber){
            this.inneridpushtoarray=[];
            debugger;
            this.inneridLocaldata=JSON.parse(localStorage.getItem("inneridSavedLocal"));
              if(this.inneridLocaldata==null||this.inneridLocaldata==''||this.inneridLocaldata==undefined){
                // let data= this.alertinboundform.value.inboundid;             
                let data= {innerid:this.alertinboundform.value.inboundid};         
              
                this.inneridpushtoarray.push(data);
                  this.api.checkinnerid({tbInnerId:this.alertinboundform.value.inboundid
                }).subscribe((res:any)=>{
                  if(res.message=="Hologram not exit"){
                      console.log(res,"resfromserver");                
                      localStorage.setItem("inneridSavedLocal",JSON.stringify(this.inneridpushtoarray));
                      this.Modal.dismiss({ 
                        'dismissed': true,
                        componentProps: { notopen: "false" },
                      });
                      
                  }else{
                      alert(res.message);  
                      this.alertinboundform.controls["inboundid"].reset();
             
                  }
                  })     
            }else{
              let countinnerid = JSON.parse(localStorage.getItem("inneridSavedLocal"))
              console.log(countinnerid); 
                let ismatch=0;
                for(let i=0;i<countinnerid.length;i++){
                  console.log(countinnerid[i])
                  if(countinnerid[i].innerid==this.alertinboundform.value.inboundid){
                    ismatch=1;
                  }
                  if((i+1)==countinnerid.length){
                    if(ismatch==1){
                      alert("please enter different innerid.");
                      this.alertinboundform.controls["inboundid"].reset();
     
                  }else{
                  let newinneridarray:any=[]
                  for(let i = 0; i<countinnerid.length;i++){
                    newinneridarray.push(countinnerid[i])
                  }
                  let data= {innerid:this.alertinboundform.value.inboundid};         
            
                  // let data= this.alertinboundform.value.inboundid;              
                    newinneridarray.push(data);
                    console.log(newinneridarray); 
                    let newarry=newinneridarray;  
                  this.api.checkinnerid({tbInnerId:this.alertinboundform.value.inboundid
                }).subscribe((res:any)=>{
                    if(res.message=="Hologram not exit"){
                      console.log(res,"resfromserver");                
                      localStorage.setItem("inneridSavedLocal",JSON.stringify(newarry));
                      this.Modal.dismiss({ 
                        'dismissed': true,
                        componentProps: { notopen: "false" },
                      });
                      
                  }else{
                      alert(res.message);          
                  }
                    
                  })
                    }
                  }
                }
            }
            }
          else{
          alert("InnerId should be greater than InnerIdStartNumber and less than InnerIdEndNumber")
          // this.alertinboundform.value.outerId.reset();  
          this.alertinboundform.controls["inboundid"].reset();
             
        }
          }
          else{
          alert("Inner Id already exists")
          this.alertinboundform.controls["inboundid"].reset();
      
        }
        })
      }else{
          this.sqlservice.gettblInBoundDetail(this.alertinboundform.value.inboundid).then((res:any)=>{
            if(res.rows.length=="0"){
              this.inneridpushtoarray=[];
            if(str>this.InnerIdStartNumber&&str<this.InnerIdEndNumber){
              this.inneridLocaldata=JSON.parse(localStorage.getItem("inneridSavedLocal"));
              if(this.inneridLocaldata==null||this.inneridLocaldata==''||this.inneridLocaldata==undefined){
              let data= {innerid:this.alertinboundform.value.inboundid};         
                this.inneridpushtoarray.push(data);
                localStorage.setItem("inneridSavedLocal",JSON.stringify(this.inneridpushtoarray))
                this.Modal.dismiss({ 
                  'dismissed': true,
                  componentProps: { notopen: "false" },
                });    
              }else{            
                let countinnerid = JSON.parse(localStorage.getItem("inneridSavedLocal"))
                console.log(countinnerid);
                  let ismatch=0;
                for(let i=0;i<countinnerid.length;i++){
                  console.log(countinnerid[i])
                  if(countinnerid[i].innerid==this.alertinboundform.value.inboundid){
                    ismatch=1;
                  }
                  if((i+1)==countinnerid.length){
                    if(ismatch==1){
                      alert("please enter different innerid.");
                      this.alertinboundform.controls["inboundid"].reset();
     
                  }else{
                  let newinneridarray:any=[]
                  for(let i = 0; i<countinnerid.length;i++){
                    newinneridarray.push(countinnerid[i])
                  }
                  let data= {innerid:this.alertinboundform.value.inboundid};         
              
                  //  let data= this.alertinboundform.value.inboundid;             
                  newinneridarray.push(data);
                  console.log(newinneridarray); 
                  localStorage.setItem("inneridSavedLocal",JSON.stringify(newinneridarray));
                  this.Modal.dismiss({ 
                    'dismissed': true,
                    componentProps: { notopen: "false" },
                  });
                    }
                  }
                }
          
                
                
              }
            }else{
              
                  alert("InnerId should be greater than InnerIdStartNumber and less than InnerIdEndNumber")
                  this.alertinboundform.controls["inboundid"].reset();
     
                }
            }else{
            alert("InnerId already exists")
             this.alertinboundform.controls["inboundid"].reset();
          }
          })
        }
    }else{
      alert("Invalid Input Check Once.");
      this.alertinboundform.controls["inboundid"].reset();
     
    }
  
   
}
close(){
  console.log(this.repeatcount);
  let countreduce=this.repeatcount-1;
  console.log(countreduce);  
  this.Modal.dismiss({ 
    'dismissed': true,
    componentProps: { notopen: "true" },

  }); 
}
  ionViewWillEnter(){
   
    this.keyboardhide=localStorage.getItem("keyboardenable");
    // alert(this.keyboardhide);
    if(this.keyboardhide=="Yes"){
      this.hideinput=false;
      setTimeout(() => {
        this.myInput.setFocus();     
      }, 500);
 
    }else{
      this.hideinput=true;
     }
     this.Event.getObservable().subscribe((data) => {
      console.log('Data received', data);
      if(data.keyboardenable=="Yes"){
        this.hideinput=false;  
        setTimeout(() => {
          this.myInput.setFocus();     
        }, 500);      
      }else if(data.keyboardenable=="No"){
        this.hideinput=true;
        this.hideinput=false;  
        setTimeout(() => {
          this.myInput.setFocus();     
        }, 500); 
      }
    })
    setTimeout(() => {
      this.myInput.setFocus();     
    }, 500);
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
  Tabclick(ev:Event){
    console.log(ev);
    ev.preventDefault();
    ev.stopPropagation();
  }
}
