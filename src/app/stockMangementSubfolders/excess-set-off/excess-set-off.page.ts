import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SqlService } from '../../services/sql.service';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { Network } from '@ionic-native/network/ngx';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-excess-set-off',
  templateUrl: './excess-set-off.page.html',
  styleUrls: ['./excess-set-off.page.scss'],
})
export class ExcessSetOffPage implements OnInit {
  sapiddata:string='';
   STNno:string='';
  warehousedetails: any;
  PalletMain: any=[];
  data: any;
  show: boolean=false;
  length: number=0;
  NetworkMode: string;
  datalocal: any;
  MainMaindata: any=[];
  finaldataoflocal: any=[];
  checkdetails: any=[];
  detailscodeprefix: any;
  constructor(public router:Router,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService,
    public network:Network ) { }

  ngOnInit() {
  }
   
  btnExt(){
    this.router.navigate(['/stock-management'])
  }
  async btnClick(){
    this.loaderservice.present();
    if(this.STNno==''){
      this.loaderservice.dismiss();
      alert("Please Enter STNNumber."); 
    }else{
      if(this.network.type!="none"&&this.NetworkMode=="online"){
         for(let i=0;i<this.data.length;i++){
          await this.btnUploadserver(this.data[i]);
          if((i+1)==this.data.length){
            this.loaderservice.dismiss();
            this.checksapiddata(this.sapiddata);
          }
        }
      }
      else{
        for(let i=0;i<this.data.length;i++){
          await this.btnUpload(this.data[i]);
          if((i+1)==this.data.length){
            this.loaderservice.dismiss();
            this.checksapiddata(this.sapiddata);

          }
        } 
      }
    }

  }
  checksapiddata(sapid){
    console.log(sapid);
    this.loaderservice.present();
    if(this.network.type!="none"||this.NetworkMode=="online"){
      this.api.getexcesssetoff({
        SapId:sapid,
        WareHouseId:this.warehousedetails.Wid
      }).subscribe((res:any)=>{
        console.log(res);  
        if(res.message=="no data exist with this SapId And WareHouseId in OutBound"){
          this.loaderservice.dismiss();
          alert("No Data Exist.");
          this.length=0;
        }else{
          this.data=res.Data;
          console.log(this.data.length);
          if(this.data.length==0){
            this.loaderservice.dismiss();
            this.length=0;
          }else{ 
            this.loaderservice.dismiss();
            this.show=true;
            this.length=this.data.length;
            console.log(this.length,"bhavani");
          }
        }  
      }) 
    }else{
     debugger;
      this.sqlservice.outBoundcheckingexcess(sapid,this.warehousedetails.Wid).then((res:any)=>{
        if(res.rows.length=="0"){
          // this.onlinedatachecking(sapid); 
          alert("No Data Exist.");
          this.length=0;
        }else{
          let header=res.rows.item(0).Header;
          console.log(header);
          this.sqlservice.outBoundcheckingexcessheader(header).then((res1:any)=>{
            if(res1.rows.length=="0"){           
    
            }else{
              debugger;
              for(let i=0;i<res1.rows.length;i++){
                console.log(res1.rows.item(i));
                debugger;
                this.sqlservice.palletmainexcesschecking(res1.rows.item(i).OuterId).then((res2:any)=>{
                  console.log(res2.rows.length);
                  debugger;
                  if(res2.rows.length=="0"){
                     debugger;
                    this.sqlservice.palletdetailsexcesschecking(res1.rows.item(i).OuterId).then((res3:any)=>{
                      console.log(res3.rows.length);
                       
                      if(res3.rows.length=="0"){
                        debugger;
                        this.sqlservice.inboundmainexcesschecking(res1.rows.item(i).OuterId).then((res4:any)=>{
                        console.log(res4.rows.length);
                       if(res4.rows.length=="0"){
                        debugger;
                        this.sqlservice.inbounddetailsexcesschecking(res1.rows.item(i).OuterId).then((res5:any)=>{
                          console.log(res5.rows.length);
    
                          if(res5.rows.length=="0"){
                          
                          }else{
                            let tablename= "tblInBoundDetail";                  
                            this.sqlservice.getPalletDetailsheader(res5.rows.item(i).Header).then((resinbound:any)=>{
                              this.PalletMain=[];
                              this.MainMaindata=[];
                              for(let k=0;k< resinbound.rows.length;k++){
                               this.MainMaindata.push(resinbound.rows.item(k));
                               if((k+1)==resinbound.rows.length){
                              for(let j=0;j<res5.rows.length;j++){
                                console.log(res5.rows.item(j));
                                debugger;
                                this.PalletMain.push(res5.rows.item(j))
                                  console.log(this.PalletMain);
                                  if((j+1)==res5.rows.length){
                                    let datafinal={
                                      Main:this.MainMaindata,
                                      DetailsData:this.PalletMain,
                                      TableName:tablename
                                    }
                                    this.finaldataoflocal.push(datafinal);
                                     console.log("this.finaldataoflocal",this.finaldataoflocal)
                                  }
                              }
                            }
                              }
                            })
                          }
                        })
                       }else{
                        let tablename= "tblInBoundMain";                  
                       
                        this.sqlservice.GetDataInboundMain(res1.rows.item(i).OuterId).then((resinbound:any)=>{
                          this.PalletMain=[];
                          this.MainMaindata=[];
                          for(let k=0;k< resinbound.rows.length;k++){
                           this.MainMaindata.push(resinbound.rows.item(k));
                        if((k+1)==resinbound.rows.length){
                          for(let j=0;j<res4.rows.length;j++){
                            console.log(res4.rows.item(j));
                            debugger;
                            console.log({TableName:tablename,Maindata:res4.rows.item(j)});
                             this.PalletMain.push(res4.rows.item(j))
                              console.log(this.PalletMain);
                              if((j+1)==res4.rows.length){
                                let datafinal={
                                  Main:this.MainMaindata,
                                  DetailsData:this.PalletMain,
                                  TableName:tablename
                                }
                                this.finaldataoflocal.push(datafinal);
                                 console.log("this.finaldataoflocal",this.finaldataoflocal)
                              }
                          }
                        }
                          }
                        })
                       }
                        })
                      }else{
                        let tablename= "tblPalletDetails";                  
                        this.sqlservice.getPalletDetailsheader(res3.rows.item(i).Header).then((resinbound:any)=>{
                          this.PalletMain=[];
                          this.MainMaindata=[];
                          for(let k=0;k< resinbound.rows.length;k++){
                           this.MainMaindata.push(resinbound.rows.item(k));
                        if((k+1)==resinbound.rows.length){
                          for(let j=0;j<res3.rows.length;j++){
                            console.log(res3.rows.item(j));
                            debugger;
                            this.PalletMain.push(res3.rows.item(j))
                              console.log(this.PalletMain);
                              if((j+1)==res3.rows.length){
                                let datafinal={
                                  Main:this.MainMaindata,
                                  DetailsData:this.PalletMain,
                                  TableName:tablename
                                }
                                this.finaldataoflocal.push(datafinal);
                                 console.log("this.finaldataoflocal",this.finaldataoflocal)
                              }
                          }
                        }
                          }
                        })
                      }                  
                    })
                   }else{
                     let tablename= "tblPalletMain";                  
                     this.sqlservice.gettblPalletMain(res1.rows.item(i).OuterId).then((resinbound:any)=>{
                      this.PalletMain=[];
                      this.MainMaindata=[];
                      for(let k=0;k< resinbound.rows.length;k++){
                       this.MainMaindata.push(resinbound.rows.item(k));
                    if((k+1)==resinbound.rows.length){
                      for(let j=0;j<res2.rows.length;j++){
                        console.log(res2.rows.item(j));
                        debugger;
                        this.PalletMain.push(res2.rows.item(j))
                          console.log(this.PalletMain);
                          if((j+1)==res2.rows.length){
                            let datafinal={
                              Main:this.MainMaindata,
                              DetailsData:this.PalletMain,
                              TableName:tablename
                            }
                            this.finaldataoflocal.push(datafinal);
                             console.log("this.finaldataoflocal",this.finaldataoflocal)
                          }
                      }
                    }
                      }
                    })
                   }
                })
                if((i+1)==res1.rows.length){ 
                  this.data=this.finaldataoflocal; 
                  this.length=this.data.length;
                  this.show=true;
                }
              }
             
            }
          })
        }
        }); 
    }
  


  }
  
  async btnUpload(data){
   console.log(data);
      if(await data.TableName=="tblPalletDetails"){
          this.sqlservice.updatepalletrtypeandstnnumber(this.STNno,data.Main[0].Header).then((res:any)=>{
              this.sqlservice.updatePalletrtypeand4(data.Main[0].Header).then((res1:any)=>{

              })
          })
      }else if(await data.TableName=="tblPalletMain"){
         this.sqlservice.updatepalletrtypeandstnnumber(this.STNno,data.Main[0].Header).then((res:any)=>{
              this.sqlservice.updatePalletrtypeand4(data.Main[0].Header).then((res1:any)=>{
                
              })
          })
      }else if(await data.TableName=="tblInBoundMain"){
        this.sqlservice.updateinboundrtypeandstnnumber(this.STNno,data.Main[0].Header).then((res:any)=>{
          this.sqlservice.updateinboundrtypeand4(data.Main[0].Header).then((res1:any)=>{
            
          })
        })
      }else if(await data.TableName=="tblInBoundDetail"){
        this.sqlservice.updateinboundrtypeandstnnumber(this.STNno,data.Main[0].Header).then((res:any)=>{
          this.sqlservice.updateinboundrtypeand4(data.Main[0].Header).then((res1:any)=>{
            
          })
        })
      }
  }
  async btnUploadserver(data){
    let values={
      Header:data.Main[0].Header,
      STNNumber:this.STNno
    }
    console.log(values, data.TableName);
    if(await data.TableName=="tblPalletDetails"){
      this.api.updatepalletstnnumber({
        Header:data.Main[0].Header,
        STNNumber:this.STNno
      }).subscribe((res:any)=>{
        console.log(res);
      })
    }
    else if(await data.TableName=="tblPalletMain"){
      this.api.updatepalletstnnumber({
        Header:data.Main[0].Header,
        STNNumber:this.STNno
      }).subscribe((res:any)=>{
        console.log(res);
      })

    }else if(await data.TableName=="tblInBoundDetail"){
      this.api.updateinboundstnnumber({
        Header:data.Main[0].Header,
        STNNumber:this.STNno
      }).subscribe((res:any)=>{
        console.log(res);
      })
    }
    else if(await data.TableName=="tblInBoundMain"){
      this.api.updateinboundstnnumber({
        Header:data.Main[0].Header,
        STNNumber:this.STNno
      }).subscribe((res:any)=>{
        console.log(res);
      })
    }
  }
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    // this.NetworkMode=="offline";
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

  btnNew(){
    this.data=[];
    this.length=0;
  }
}
