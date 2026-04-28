import { Component, OnInit ,Input} from '@angular/core';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { SqlService } from '../../services/sql.service';

@Component({
  selector: 'app-editproduct',
  templateUrl: './editproduct.page.html',
  styleUrls: ['./editproduct.page.scss'],
})
export class EditproductPage implements OnInit {
  @Input() value: any; 
  editproductform:FormGroup;
  productdata:any; 
  isSubmitted:boolean;
  Productname: any;
  Productcode: any;
  Childcount: any;
  constructor(public formBuilder:FormBuilder,
    public sqlservice:SqlService,
    public modal:ModalController,
    public Modal:ModalController) {
    this.editproductform = this.formBuilder.group({
      Productcode: ['',Validators.required],     
      Productname:['', Validators.required],
      Childcount: ['', Validators.required]
      });
    
   }

  ngOnInit() {

  }
  btnOk(){
    this.isSubmitted=true;
    console.log(this.editproductform);
    if(this.editproductform.valid){
      // alert(this.editproductform.value.Childcount);
      if(this.editproductform.value.Childcount>=1){
        let product;
        if(this.productdata.ProductID){
           product= this.productdata.ProductID; 
        }
        if(this.productdata.ProductId){
           product= this.productdata.ProductId; 
        }
           
        console.log(product,this.editproductform.value.Productname,this.editproductform.value.Productcode);
        this.sqlservice.updatetblproducts(product,this.editproductform.value.Productname,this.editproductform.value.Productcode,this.editproductform.value.Childcount).then((res:any)=>{
          alert("Product Updated Successfully..");
          this.modal.dismiss({ 
            'dismissed': true,
            componentProps: { closebtn: "false" },
          }); 
        })
      }else{
        alert("Atleast Child Count Graterthan or Equal to 1.")
      }
     
    }else{
      alert("please enter details");
      return false;
    }
  }
  btnCancel(){
    this.modal.dismiss({ 
      'dismissed': true,
      componentProps: { closebtn: "true" },
    }); 
  }
  get errorControl() {
    return this.editproductform.controls;
  }
  ionViewWillEnter(){
    console.log(JSON.parse(this.value));
    this.productdata=JSON.parse(this.value);
    this.Productname=this.productdata.ProductName;
    this.Productcode=this.productdata.ProductCode;
    this.Childcount=this.productdata.ChildCount;
    console.log(this.productdata);
  }
}
