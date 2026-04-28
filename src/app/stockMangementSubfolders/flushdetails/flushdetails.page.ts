import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';

@Component({
  selector: 'app-flushdetails',
  templateUrl: './flushdetails.page.html',
  styleUrls: ['./flushdetails.page.scss'],
})
export class FlushdetailsPage implements OnInit {

  outboundform:FormGroup;
  @ViewChild('input') myInput ;
  flushstock: any;
  datatype: any;
  tablename: any;
  data: any;
  submitted: boolean;
  warehousedetails: any;
  userlogindetails: any;
  header: any;
  constructor(public formBuilder:FormBuilder,  
    public api:HhtDatabaseService,
    public alertController:AlertController, 
    public modal:ModalController) {
      this.outboundform = this.formBuilder.group({      
        OuterId: ['', Validators.required]
      })
     }

  ngOnInit() {

  }

  submit(){
    this.submitted=true;
    if(this.outboundform.valid){
      this.api.flushstockstep1({
        Id:this.outboundform.value.OuterId, 
        WareHouseId:this.warehousedetails.Wid
      }).subscribe((res1:any)=>{
        console.log(res1)
        if(res1.status=="failed"){
         alert(res1.message); 
          this.outboundform.controls['OuterId'].reset();
        }else{     
          this.api.flushstockstep2({
            Id:this.outboundform.value.OuterId, 
            WareHouseId:this.warehousedetails.Wid
          }).subscribe((res:any)=>{
            if(res.status=="failed"){
              alert(res.message);
              this.outboundform.controls['OuterId'].reset();
            }else{
              console.log(res);
              this.data=res.Data[0].Main;
              this.header=res.Data[0].Main[0].Header;         
              console.log(this.data);
              this.tablename=res.Data[0].TableName;
              this.datatype=res.Data[0].Type;              
              this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
              let OutBoundpushtoarray=[];
              if(this.flushstock==null||this.flushstock==''||this.flushstock==undefined){
                let data= {type:this.datatype,OuterId:this.outboundform.value.OuterId,tablename:this.tablename,header:this.header};         
                OutBoundpushtoarray.push(data);
                localStorage.setItem("flushstock",JSON.stringify(OutBoundpushtoarray));
                this.modal.dismiss({ 
                'dismissed': true,
                componentProps: { notopen: "false" },
                });
              }else{
                let countinnerid = JSON.parse(localStorage.getItem("flushstock"))
                console.log(countinnerid);
                let ismatch=0;
                for(let i=0;i<countinnerid.length;i++){
                console.log(countinnerid[i])
                if(countinnerid[i].OuterId==this.outboundform.value.OuterId){
                    ismatch=1;
                }
                if((i+1)==countinnerid.length){
                    if(ismatch==1){
                      alert("OuterId already exsits.Please Enter Different OuterId.");
                      this.outboundform.controls['OuterId'].reset();
                    }else{
                    // checking scanned id in local memory is not equal
                    let newoutboundidarray:any=[]
                    for(let i = 0; i<countinnerid.length;i++){
                        newoutboundidarray.push(countinnerid[i])
                    }
                    let data= {type:this.datatype,OuterId:this.outboundform.value.OuterId,tablename:this.tablename,header:this.header};         
                    newoutboundidarray.push(data);
                    console.log(newoutboundidarray); 
                    localStorage.setItem("flushstock",JSON.stringify(newoutboundidarray));
                    this.modal.dismiss({ 
                    'dismissed': true,
                    componentProps: { notopen: "false" },
                    });
                  }
                }
              }
            }
            }
          })   
        
      }
      })

    }else{
      alert("Please Enter OuterId.");
      return false;
    }
    
  }
  close(){
    this.modal.dismiss({ 
      'dismissed': true,
      componentProps: { notopen: "true" },
    }); 
  }
  ionViewWillEnter(){
    // autofocus input field
    setTimeout(() => {
      this.myInput.setFocus();   
    }, 500);
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
    
  }
}
