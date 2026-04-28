import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SqlService } from '../../services/sql.service';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-editstorelocations',
  templateUrl: './editstorelocations.page.html',
  styleUrls: ['./editstorelocations.page.scss'],
})
export class EditstorelocationsPage implements OnInit {
  data: any;
  @Input() value: any; 
  newSL:FormGroup;
  editstore: any=[];
  editstore1: any;
  storelocation: any;
  description: any;
  isSubmitted: boolean;
  constructor(private route: ActivatedRoute,
    public formBuilder:FormBuilder,
    public sqlservice:SqlService,
    public modal:ModalController,
     private router: Router) {
     this.newSL = this.formBuilder.group({
      storelocation: ['',Validators.required],     
        // storelocation: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
        description:['', Validators.required] 
      });
   }

  ngOnInit() {

  }
  ionViewWillEnter(){
    console.log(this.value,"this.value")
    this.sqlservice.gettblStoreLocationsbyid(this.value).then((res:any)=>{
      if(res.rows.length=="0"){
      }else{
        for(let i=0;i<res.rows.length;i++){
          console.log(res.rows.item(0));
         this.editstore.push(res.rows.item(0));
         if((i+1)==res.rows.length){
          this.editstore1=this.editstore;
          console.log(this.editstore1)
          this.storelocation= this.editstore1[0].StoreLocation;
          this.description= this.editstore1[0].Description;
          
         }
        }
      }
    })
  }
  btnOk(){
   this.isSubmitted=true;
   console.log(this.newSL);
   if(this.newSL.valid){
     console.log(this.value,this.storelocation,this.description);
     this.sqlservice.edittblStoreLocations(this.value,this.newSL.value.storelocation,this.newSL.value.description).then((res:any)=>{
      alert("successfully updated");
      this.btnCancel();
  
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
  get errorControl() {
    return this.newSL.controls;
  }
}
