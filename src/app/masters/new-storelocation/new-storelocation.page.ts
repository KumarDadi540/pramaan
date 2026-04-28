import { Component, OnInit } from '@angular/core';
import { FormBuilder,FormGroup,Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { SqlService } from '../../services/sql.service';

@Component({
  selector: 'app-new-storelocation',
  templateUrl: './new-storelocation.page.html',
  styleUrls: ['./new-storelocation.page.scss'],
})
export class NewStorelocationPage implements OnInit {
  newSL: FormGroup;
  isSubmitted: boolean;

  
  constructor(
    public modal :ModalController,
    public sqlservice:SqlService,
    public formBuilder:FormBuilder){
    this.newSL = this.formBuilder.group({
      storelocation: ['',Validators.required],
      // ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
      description:['', Validators.required] 
    });
  
   }
   get errorControl() {
    return this.newSL.controls;
  }
  ngOnInit() {
  }
  btnOk(){
    this.isSubmitted=true;
    if(this.newSL.valid){
      this.sqlservice.checkstorelocation(this.newSL.value.storelocation).then((res1:any)=>{
        if(res1.rows.length==0){
          this.sqlservice.createStoreLocations(this.newSL.value.storelocation,this.newSL.value.description).then((res:any)=>{
            alert("successfully created");
            this.modal.dismiss({ 
            'dismissed': true
          }); 

          }) 
        }else{
          alert("storelocation already exisits.");
        }
      })
     
    }else{
      alert("please enter details.");
      return false;
    }
  }
  btnCancel(){
    this.modal.dismiss({ 
      'dismissed': true
    }); 
  }
}
