import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SqlService } from '../../services/sql.service';
import { Router } from '@angular/router';
import { HhtDatabaseService } from '../../services/hht-database.service';

@Component({
  selector: 'app-create-warehouse',
  templateUrl: './create-warehouse.page.html',
  styleUrls: ['./create-warehouse.page.scss'],
})
export class CreateWarehousePage implements OnInit {
  mMulti=false;
  createwarehouseform:FormGroup;
  isSubmitted: boolean;
  checknetworkmode: any;
  constructor(
    public modal : ModalController,
    public formBuilder:FormBuilder,
    public sqlservice:SqlService,
    public route:Router,
    public api:HhtDatabaseService
  ) {

    this.createwarehouseform = this.formBuilder.group({
      code: ['', Validators.required],
      hprefix: ['', Validators.required],
      sl: ['', Validators.required],
      name: ['', Validators.required],
      area: ['', Validators.required],
      // networkmode:['', Validators.required]
    });
   }

  ngOnInit() {
  }
  btnOk(){
    // this.modal.dismiss()
    console.log(this.createwarehouseform.value);
    this.isSubmitted = true;
    if(this.createwarehouseform.valid){

      // if(this.createwarehouseform.value.networkmode=="offline"){
        this.sqlservice.getcompaniesdeatilsbyname(this.createwarehouseform.value.name,this.createwarehouseform.value.code).then((resnew:any)=>{
        if(resnew.rows.length=="0"){
          this.sqlservice.insertNewcompanie(this.createwarehouseform.value).then((res:any)=>{
            console.log(res);
            alert("warehouse created successfully.");
            this.createwarehouseform.reset();
            this.isSubmitted = false;
            this.route.navigate(["/warehouse-selection"]);

          }).catch((err:any)=>{
            console.log(err);
          })
        }else{
          alert("warehouse already exists");
        }
      })
    // }else{
    //   this.api.checkwharehosue({WareHouseCode:this.createwarehouseform.value.code}).subscribe((res:any)=>{
    //    console.log(res); 
    //    if(res.message=="data not found"){
    //     this.sqlservice.getcompaniesdeatilsbyname(this.createwarehouseform.value.name,this.createwarehouseform.value.code).then((resnew:any)=>{
    //       if(resnew.rows.length=="0"){
    //         this.sqlservice.insertNewcompanie(this.createwarehouseform.value).then((res:any)=>{
    //           console.log(res);
    //           alert("warehouse created successfully.");
    //           this.createwarehouseform.reset();
    //           this.isSubmitted = false;
    //         }).catch((err:any)=>{
    //           console.log(err);
    //         })
    //       }else{
    //         alert("warehouse already exists");
    //       }
    //      }) 
    //    }else{
    //      alert("warehouse already exsits.");
    //    }
          
    //   },(err:any)=>{
    //    alert(err)
    //   })
    // }
 
    }else{
      // alert("Please enter Details");
      return false;
    }
  }
  btncancel(){
    // this.modal.dismiss();
    this.route.navigate(["/warehouse-selection"]);
  }
  
  get errorControl() {
    return this.createwarehouseform.controls;
  }
}
