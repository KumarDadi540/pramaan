import { resolveSanitizationFn } from '@angular/compiler/src/render3/view/template';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SqlService } from '../../services/sql.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-setup',
  templateUrl: './setup.page.html',
  styleUrls: ['./setup.page.scss'],
})
export class SetupPage implements OnInit {
  setupForm:FormGroup;
  ischecked: number=0;
  warehousedetails: any;
  submitted: boolean;
  HeaderPrefix: any;
  ItemCodeHasPrefix: any;
  ItemCodePrefix: any;
  InnerIdPrefix: any;
  OuterIdPrefix: any;
  InnerIdStartNumber: any;
  InnerIdEndNumber: any;
  OuterIdStartNumber: any;
  OuterIdEndNumber: any;
  networkmode: any;
  checked: boolean=false;
  Header: any;
  constructor(public formbuilder:FormBuilder,
    public router:Router,
    public sqlserivce:SqlService) {
    this.setupForm = this.formbuilder.group({
      ichp:['', Validators.required],
      inneridprefix:['', Validators.required],
      outeridprefix:['', Validators.required],
      inneridseriesstart:['', Validators.required],
      inneridseriesend:['', Validators.required],
      outeridseriesstart:['', Validators.required],
      outeridseriesend:['', Validators.required], 
      networkmode:['', Validators.required]
      
    });
   }

  ngOnInit() {
  }
  btnSave(){
    console.log(this.warehousedetails);
    console.log(this.warehousedetails.HeaderPrefix)
    this.submitted=true;
    if(this.setupForm.valid){
      console.log(this.setupForm.value.inneridseriesstart,this.setupForm.value.inneridseriesend)
      console.log(this.setupForm.value.inneridseriesstart<this.setupForm.value.inneridseriesend)
      // console.log(this.setupForm.value.inneridseriesstart>this.setupForm.value.inneridseriesend)
      if(this.setupForm.value.inneridseriesstart<this.setupForm.value.inneridseriesend){
        if(this.setupForm.value.outeridseriesstart<this.setupForm.value.outeridseriesend){
       
      console.log(this.setupForm.value);
      let ischecked={
        ischeckedprefix:this.ischecked
      }
      let HeaderPrefix1={
        HeaderPrefix:this.warehousedetails.HeaderPrefix
      }
      let warehouseid={
        WareHouseId:this.warehousedetails.Wid
      }
      let data={
       ...this.setupForm.value,...ischecked,...HeaderPrefix1,...warehouseid
      }
      console.log(data)
      this.sqlserivce.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res:any)=>{
        if(res.rows.length=="0"){
         this.sqlserivce.inserttblCodePrefixes(data).then((res1:any)=>{
           alert("Successfully Created.");
           this.setupForm.reset();
           this.ionViewWillEnter();
         }).catch((err)=>{
           alert("Insertion Error...");
         })
        }else{
          console.log(data);
        //  alert("codeprefixes already exisits.");
        this.sqlserivce.updatetblCodePrefixesbywarehouseid(data).then((res2:any)=>{
          alert("Updated Data Successfully.")
        }).catch((err)=>{
          alert("Updation Error...");
        })
        }
      })

       }
      else{
        alert("OuterIdEndNumber is greater than OuterIdStartNumber.")
    
      }
    }
       else{
         alert("InneridEndNumber is greater than InnerIdStartNumber.")
       }
    }else{
      alert("please enter all details");
      return false;
    }
  
  }
  btnExit(){
    this.router.navigate(["/dashboard"])
  }
  itemcodeprefix(ev){
     console.log(ev);
     if(ev.detail.checked==true){
      this.ischecked=1;
     }else{
      this.ischecked=0;
     }
  }
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    console.log(this.warehousedetails);
    console.log(this.warehousedetails.HeaderPrefix);
    this.sqlserivce.gettblCodePrefixeswid(this.warehousedetails.Wid).then((res:any)=>{
      console.log(res);
      if(res.rows.length=="0"){

      }else{
        this.HeaderPrefix=res.rows.item(0).HeaderPrefix;
        this.ItemCodeHasPrefix=res.rows.item(0).ItemCodeHasPrefix;
        if(this.ItemCodeHasPrefix==1){
          this.checked=true;
        }else{
          this.checked=false;
        }
        console.log(res.rows.item(0),"res.rows.item(0)");
        this.ItemCodePrefix=res.rows.item(0).ItemCodePrefix;
        console.log(this.ItemCodeHasPrefix, this.ItemCodePrefix)
        this.InnerIdPrefix=res.rows.item(0).InnerIdPrefix;        
        this.OuterIdPrefix=res.rows.item(0).OuterIdPrefix;
        this.InnerIdStartNumber=res.rows.item(0).InnerIdStartNumber;
        this.InnerIdEndNumber=res.rows.item(0).InnerIdEndNumber;        
        this.OuterIdStartNumber=res.rows.item(0).OuterIdStartNumber;
        this.OuterIdEndNumber=res.rows.item(0).OuterIdEndNumber;
        this.networkmode=res.rows.item(0).NetworkMode; 
        this.Header=res.rows.item(0).Header; 
        console.log( this.networkmode) 
      }
    })

  }
}
