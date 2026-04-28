import { Component, OnInit } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';
import { OutbounddetailsPage } from '../outbounddetails/outbounddetails.page';
import { SaveoutboundPage } from '../saveoutbound/saveoutbound.page';
import { Network } from '@ionic-native/network/ngx';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { Router } from '@angular/router';
import { SqlService } from '../../services/sql.service';
import { EventsService } from '../../services/events.service';
import { FileChooser } from '@ionic-native/file-chooser/ngx';
import { FilePath } from '@ionic-native/file-path/ngx';
import { File, FileEntry } from '@ionic-native/file/ngx';
// import { File } from '@awesome-cordova-plugins/file/ngx';
import { Storage } from '@ionic/storage';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
@Component({
  selector: 'app-outbound',
  templateUrl: './outbound.page.html',
  styleUrls: ['./outbound.page.scss'],
})
export class OutboundPage implements OnInit {
  myDate: string;
  sapiddata:string='';
  outerIdsavedlocaldata: any;
  outerIdsavedlocaldatalength1: number;
  outerIdsavedlocaldatalength: any;
  removeouterid: string='';
  NetworkMode: any;
  detailscodeprefix: any;
  checkdetails: any=[];
  warehousedetails: any;
  palletcount: any=[];
  casecount: any=[];
  finalpalletcount: number=0;
  finalcasecount: number=0;
  error: string='';
  sapiddata1: string='';
  createdon: string;
  value: string[];
  newheader: any;
  newheaderfinal: any;
  tablename: any;
  Maindataofinsert: any;
  searchingalltabledata: any;
  hideinput: boolean=true;
  keyboardhide: string;
  result: Promise<any>;
  result1: Promise<void>;
  private blob: Blob;
  private promise: Promise<string>;
  constructor(public Modal:ModalController,
    public route:Router,
    public api:HhtDatabaseService,
    public network:Network,
    public Event:EventsService,
    public sqlservice:SqlService,
    private platform: Platform,
    private storage: Storage,
    private file: File,    
    private fileChooser: FileChooser,
    public loaderservice: LoadercontrollerService,
    private filePath: FilePath) { }

  ngOnInit() {
  }
  clearsapid(ev){
    if(ev.detail.value==''){
      this.sapiddata='';
    }
  }
  fileCheck: any;
  sapid(){
 //debugger
    if(this.network.type!="none"&&this.NetworkMode=="online"){
    //  alert("save")
    this.loaderservice.present();
      this.api.sapidchecking({
        SapId:this.sapiddata,
        WareHouseId:this.warehousedetails.Wid
      }).subscribe((res:any)=>{
        // console.log(res);
        if(res.message=="No Data Exist"){
          this.sapiddata1=""; 
          this.error="server";
          alert("SAP ID Not Found.");
        }else{
          // this.sapiddata1=this.sapiddata; 
          // this.error="noserver"; 
          // this.btnAdd();
          this.api.sapidchecking1({
            SapId:this.sapiddata,
            WareHouseId:this.warehousedetails.Wid
          }).subscribe(async (res:any)=>{
            // console.log(res);
            if(res.message=="No Data Exist"){
              this.sapiddata1=this.sapiddata; 
              this.error="noserver"; 
              this.updateLocalData();
              this.btnAdd();
            }else{
              this.sapiddata1=""; 
              this.error="server";
              alert("Outbound Already Exist.");
            }
          })
        }
      })
      this.loaderservice.dismiss();
    }else{
      this.sapiddata1=this.sapiddata;  
      this.error="noserver";
      //swamy19082022

      this.updateLocalData();
      this.btnAdd();
    }  
  }
  tablData: any;
  tablData9: any=[];
  updateLocalData(){
    if(!localStorage.getItem("outbounddatasavedlocal")){
        this.sqlservice.getsaplocaldata(this.sapiddata).then((tabldata:any)=>{
          console.log(this.sapiddata,'sapiddata-hr')
            console.log(tabldata,'tabldata')
            // this.tablData = tabldata.rows;

            for(var i=0;i<tabldata.rows.length;i++){
              let item = tabldata.rows.item(i);
              if(item.OutboundId != undefined || item.OutboundId != "undefined"){
                this.tablData9.push(item);
              }
            }

            console.log(this.tablData9,'tablData9')
            localStorage.setItem('outbounddatasavedlocal', JSON.stringify(this.tablData9));
            this.outerIdsavedlocaldata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
          });
    }
  }
  async btnAdd(){
    // console.log(this.sapiddata,'sapiddata-hr',this.NetworkMode)
   if(this.network.type!="none"&& this.NetworkMode=="online"){
    if(this.sapiddata1==""&&this.error==""){
      alert("Please Enter SapId");
    }else if(this.sapiddata1==""&&this.error=="server"){
      alert("Your Entered SapId Not Available in Database.");
    }else{
    // console.log(this.sapiddata,'sapiddata-hr else')
    const modal = await this.Modal.create({
       component:OutbounddetailsPage,
       cssClass:'alertpalletbounddetails', 
       backdropDismiss:false,
       componentProps: { SapId:this.sapiddata}
      })
    //  let dataReturned;
     //ondismiss parent page refresh  
     modal.onDidDismiss().then((modalData:any) => {   
           // console.log(modalData);
          //  dataReturned = modalData.data;        
           // console.log(dataReturned.dismissed);            
           if(modalData.data.componentProps.notopen!="true"){
            if(this.sapiddata1!=''){
              this.btnAdd();
            }
           }
           this.ionViewWillEnter();
     });
     modal.present();
    }
   }else{
    if(this.sapiddata1==""){
      alert("Please Enter SapId");
    }else{
      const modal = await this.Modal.create({
        component:OutbounddetailsPage,
        cssClass:'alertpalletbounddetails', 
        backdropDismiss:false,      
        componentProps: { SapId:this.sapiddata}
      })
      let dataReturned;
      //ondismiss parent page refresh  
      modal.onDidDismiss().then((modalData:any) => {   
            // console.log(modalData);
            dataReturned = modalData.data;        
            // console.log(dataReturned.dismissed);
            if(modalData.data.componentProps.notopen!="true"){
              if(this.sapiddata1!=''){
                this.btnAdd();
              }
             }
            this.ionViewWillEnter();
      });
      modal.present();
    }
  
   }
  
  }
  async setFilefilterData(checkkey){
    const promise = this.file.readAsText(this.file.dataDirectory, this.sapiddata+".json");
    await promise.then(value => {
      const items=JSON.parse(value);
      const filtered = items.filter(item => item.Header !==  checkkey);
      this.writeToAccessJSONFile([...filtered])
    },error=>{
      console.log(error);
    });
}
writeToAccessJSONFile(text: any) {
  const blobdata = new Blob([text], { type: 'application/json' });
  this.file.writeExistingFile(this.file.dataDirectory,this.sapiddata+".json", blobdata)
}
getFileData(){
  return new Promise(async(resolve,reject)=>{
    const promise = this.file.readAsText(this.file.dataDirectory, this.sapiddata+".json");
    await promise.then(value => {
      resolve(JSON.parse(value))
    },error=>{
      console.log(error);
      reject(error)
    });
  })
}
 async btnRemove(){
  console.log(this.removeouterid,'this.removeouterid123',this.sapiddata);
    if(this.removeouterid!=''){
      // console.log(this.removeouterid);
      const items = JSON.parse(localStorage.getItem('outbounddatasavedlocal'));
      const filtered = items.filter(item => item.OutboundId !== this.removeouterid);
      localStorage.setItem('outbounddatasavedlocal', JSON.stringify(filtered));
      this.sqlservice.deletelocalstoredata(this.sapiddata,this.removeouterid).then((deleted:any) => {
        console.log(deleted)
      })
     
      this.outerIdsavedlocaldata=filtered;
      if( this.outerIdsavedlocaldata==null||  this.outerIdsavedlocaldata==''|| this.outerIdsavedlocaldata==undefined){
        this.outerIdsavedlocaldatalength1=0;
      }else{
        // var d;
        // this.result = this.file.writeFile(this.file.dataDirectory, 'assets/data/tickets.json', JSON.stringify(this.outerIdsavedlocaldata), {replace: false});
        // this.result = this.file.writeFile(this.file.dataDirectory, 'assets/data/tickets.json', this.outerIdsavedlocaldata, {replace: false});
        // this.result1 = this.file.readAsText(this.file.dataDirectory, 'assets/data/sapData.json').then(
        //   function (data) {
        //       d.resolve(JSON.parse(data));
        //   }, function (error) {
        //       // ...
        //   });
        // this.file.createFile(this.file.dataDirectory, 'jasonData.json', true);
        // // console.log("came 2")
        // this.blob = new Blob([this.outerIdsavedlocaldata], { type: 'application/json' });
        // let t=await this.setFile(this.blob,'jasonData.json')
        // // console.log(t)
        // this.file.writeFile(this.file.dataDirectory, 'jasonData.json', this.blob, {replace: true, append: false});
        // this.file.readAsText(this.file.dataDirectory, 'jasonData.json').then((value)=>{
        //   // console.log(value,'valuee')
        // });
          // // console.log(this.result,'result11')
          
        this.outerIdsavedlocaldatalength=this.outerIdsavedlocaldata.length;
        // // console.log(this.outerIdsavedlocaldatalength1);
        if(this.outerIdsavedlocaldatalength==null||this.outerIdsavedlocaldatalength==undefined||this.outerIdsavedlocaldatalength==''){
          this.outerIdsavedlocaldatalength1=0;
        }else{
          this.sqlservice.palletcount(this.sapiddata).then((palletdata:any)=>{
            console.log(palletdata,'palletdata')
            this.finalpalletcount = palletdata.rows.length;
          });
      
          this.sqlservice.casecount(this.sapiddata).then((casedata:any)=>{
            console.log(casedata,'casedata')
            this.finalcasecount = casedata.rows.length;
            
          });
          // this.outerIdsavedlocaldatalength1=this.outerIdsavedlocaldatalength;
          // this.palletcount=[];
          // this.casecount=[];
          // for(let i=0;i<this.outerIdsavedlocaldatalength1;i++){
          //   if(this.outerIdsavedlocaldata.type=="pallet"){
          //     let palletcount={
          //       palletcount:i
          //     }
          //     this.palletcount.push(palletcount);
          //   }else if(this.outerIdsavedlocaldata.type=="case"){
          //     let palletcount={
          //       casecount:i
          //     }
          //     this.casecount.push(palletcount);
          //   }else{
  
          //   }
          //   if((i+1)==this.outerIdsavedlocaldatalength1){
          //     this.finalpalletcount=this.palletcount.length;
          //     this.finalcasecount=this.casecount.length;
          //   }
          // }
        }
      }
    }else{
      alert("please select data to remove.")
    }
  } 
  public async getFile(callback: Function): Promise<void> {
    const fileURI: string = await this.fileChooser.open();
    const filePathUrl: string = await this.filePath.resolveNativePath(fileURI);
    const fileName: string = filePathUrl.substring(filePathUrl.lastIndexOf('/') + 1);
    const fileEntry: FileEntry = await this.file.resolveLocalFilesystemUrl(fileURI) as FileEntry;
    const reader: FileReader = new FileReader();

    let fileReadResult: string | ArrayBuffer;
    let mp3File: any;

    fileEntry.file((file: any): void => {
      mp3File = file;
      reader.readAsDataURL(mp3File);
    });

    reader.onloadend = (): void => {
      fileReadResult = reader.result;
      callback({
        data: { base64: fileReadResult as string },
        fileName
      });
    };
}
public async setFile(dataObj,filename) {
  
  return new Promise(async(resolve,reject)=>{
    // const fileURI: string = await this.fileChooser.open();
    // const fileEntry: FileEntry = await this.file.resolveLocalFilesystemUrl(fileURI+filename) as FileEntry;
    const fileEntry: FileEntry = await this.file.resolveLocalFilesystemUrl(filename) as FileEntry;
  
  
    fileEntry.createWriter(function (fileWriter) {
  
      fileWriter.onwriteend = function() {
          // console.log("Successful file write...");
          resolve("done")
      };
  
      fileWriter.onerror = function(e) {
          // console.log("Failed file write: " + e.toString());
          reject(e)
      };
  
      fileWriter.write(dataObj);
  });
  })



}
  // async btnNew(){
  // localStorage.removeItem("outbounddatasavedlocal");
  // // localStorage.removeItem("headertabledata");
  // this.outerIdsavedlocaldata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
  // if( this.outerIdsavedlocaldata==null||  this.outerIdsavedlocaldata==''|| this.outerIdsavedlocaldata==undefined){
  //   this.outerIdsavedlocaldatalength1=0;
  // }else{
  //   this.outerIdsavedlocaldatalength=this.outerIdsavedlocaldata.length;
  //   // console.log(this.outerIdsavedlocaldatalength1);
  //   if(this.outerIdsavedlocaldatalength==null||this.outerIdsavedlocaldatalength==undefined||this.outerIdsavedlocaldatalength==''){
  //     this.outerIdsavedlocaldatalength1=0;
  //   }else{
  //     // // console.log("came 1")
  //     // this.blob = new Blob([this.outerIdsavedlocaldata], { type: 'application/json' });
  //     // let t=await this.setFile(this.outerIdsavedlocaldata,'jasonData.json');
  //     // // console.log(t)
  //       // this.file.writeFile(this.file.dataDirectory, 'jasonData.json', this.blob, {replace: true, append: false});
  //       // this.file.readAsText(this.file.dataDirectory, 'jasonData.json').then((value)=>{
  //       //   // console.log(value,'valuee')
  //       // });

  //     this.outerIdsavedlocaldatalength1=this.outerIdsavedlocaldatalength;
  //     this.palletcount=[];
  //     this.casecount=[];
  //     for(let i=0;i<this.outerIdsavedlocaldatalength1;i++){
  //       if(this.outerIdsavedlocaldata.type=="pallet"){
  //         let palletcount={
  //           palletcount:i
  //         }
  //         this.palletcount.push(palletcount);
  //       }else if(this.outerIdsavedlocaldata.type=="case"){
  //         let palletcount={
  //           casecount:i
  //         }
  //         this.casecount.push(palletcount);
  //       }else{

  //       }
  //       if((i+1)==this.outerIdsavedlocaldatalength1){
  //         this.finalpalletcount=this.palletcount.length;
  //         this.finalcasecount=this.casecount.length;
  //       }
  //     }
  //   }
  // }

  // }
  async btnSave(){
    this.loaderservice.present();
        this.outerIdsavedlocaldata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
          if(this.outerIdsavedlocaldata==null||  this.outerIdsavedlocaldata==''|| this.outerIdsavedlocaldata==undefined){
            this.loaderservice.dismiss();
           alert("Please Add OuterId's");
          }else{
            this.loaderservice.dismiss();
            const modal = await this.Modal.create({
              component:SaveoutboundPage,
              cssClass:'mastersCreateUser', 
              backdropDismiss:false,
              componentProps: { casecount:this.finalcasecount,palletcount:this.finalpalletcount,value: JSON.stringify(this.outerIdsavedlocaldata),sapid:this.sapiddata},
                                      
            
              })
              let dataReturned;
              //ondismiss parent page refresh  
              modal.onDidDismiss().then((modalData:any) => {   
                    // console.log(modalData);
                    dataReturned = modalData.data;        
                    // console.log(dataReturned.dismissed); 
                    //debugger
                     // console.log(dataReturned.openaddbtn);
                   if(dataReturned.componentProps.openaddbtn=="true"){
                    // commented 22nov
                    // if(this.sapiddata1!=''){
                      //   this.btnAdd();
                      // }
                   this.sapiddata1='';
                   this.sapiddata='';
                   this.finalpalletcount=0;
                   this.finalcasecount=0;
                   
                    }
                    this.ionViewWillEnter(); 
                  
              });
              modal.present();
          }
    
  }
  btnExit(){
    this.route.navigate(["/dashboard"]);
  }
  ionViewWillEnter(){
    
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
        // console.log('Data received', data);
        if(data.keyboardenable=="Yes"){
          this.hideinput=true
        }else{
          // this.hideinput=false;
        }
      })
     
    this.myDate=new Date().toString();
    this.outerIdsavedlocaldata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
    if( this.outerIdsavedlocaldata==null||  this.outerIdsavedlocaldata==''|| this.outerIdsavedlocaldata==undefined){
      this.outerIdsavedlocaldatalength1=0;
    }else{
      this.outerIdsavedlocaldatalength=this.outerIdsavedlocaldata.length;
      // console.log(this.outerIdsavedlocaldatalength1);
      if(this.outerIdsavedlocaldatalength==null||this.outerIdsavedlocaldatalength==undefined||this.outerIdsavedlocaldatalength==''){
        this.outerIdsavedlocaldatalength1=0;
      }else{
        // this.outerIdsavedlocaldatalength1=this.outerIdsavedlocaldatalength;
        // this.palletcount=[];
        // this.casecount=[];
        // console.log(this.sapiddata,'shekhar')
        this.sqlservice.palletcount(this.sapiddata).then((palletdata:any)=>{
          console.log(palletdata,'palletdata')
          this.finalpalletcount = palletdata.rows.length;
        });
    
        this.sqlservice.casecount(this.sapiddata).then((casedata:any)=>{
          console.log(casedata,'casedata')
          this.finalcasecount = casedata.rows.length;
          
        });
       //debugger
        // for(let i=0;i<this.outerIdsavedlocaldatalength1;i++){
        //  //debugger
        //   if(this.outerIdsavedlocaldata[i].type=="pallet"){
        //    //debugger 
        //     let palletcount={
        //       palletcount:i
        //     }
        //    //debugger
        //     this.palletcount.push(palletcount);
        //   }else if(this.outerIdsavedlocaldata[i].type=="case"){
        //    //debugger
        //     let palletcount={
        //       casecount:i
        //     } 
        //     this.casecount.push(palletcount);
        //   }else{ 
        //   }
        //   if((i+1)==this.outerIdsavedlocaldatalength1){
        //     this.finalpalletcount=this.palletcount.length;
        //     this.finalcasecount=this.casecount.length;
        //     // console.log(this.finalpalletcount,this.finalcasecount)
        //   }
        // }
      }
    }

    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res:any)=>{
      // console.log(res.rows.length);
      if(res.rows.length=="0"){  
        this.checkdetails=[];  
      }else{
        this.checkdetails=[];
        for(var i=0;i<res.rows.length;i++){
          // console.log(res.rows.item(i));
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
  selectinnerid(data){
    data.selected=true;
    this.removeouterid=data.OutboundId; 
    this.outerIdsavedlocaldata.filter((e)=>e.OutboundId!=data.OutboundId).map((el)=>{el.selected=false;})

    // this.outerIdsavedlocaldata.map(e=>{   
    //   console.log(e,'data1'); 
    //   console.log(data,'data2'); 
    //   if(e.OutboundId==data.OutboundId){ 
    //      if(e.selected==true){
    //       e.selected=false; 
    //       this.removeouterid="";
    //       console.log('h1');
    //     }
    //     else{ 
    //       e.selected=true;  
    //       this.removeouterid=e.OutboundId; 
    //       // console.log(this.removeouterid);  
    //       console.log(this.removeouterid,'h2');
    //     }
    //   }
    //   else{ 
    //     e.selected=false; 
    //     this.removeouterid=""; 
    //     console.log('h3');
    //   }
    // })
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
   
   
    // // console.log(this.keyboardhide);
  }
}
