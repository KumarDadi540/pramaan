import { Content } from '@angular/compiler/src/render3/r3_ast';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { SqlService } from '../../services/sql.service';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-login-warehouse',
  templateUrl: './login-warehouse.page.html',
  styleUrls: ['./login-warehouse.page.scss'],
})
export class LoginWarehousePage implements OnInit {
  @ViewChild(IonContent) private content: IonContent;  
  warehoseCode:any
  loginDetails:any
  loginForm: FormGroup;
  isSubmitted: boolean;
  logindata: any=[];
  warehouse: any;
  code: any;
  validation_messages = {
    'username': [
      { type: 'pattern', message: 'UserName allows only  upper and lower case letters.' }
    ],
  };
  constructor(
    public router:Router,
    public sqlservice:SqlService,
    public formBuilder:FormBuilder,
    public loadingservice:LoadercontrollerService
  ) { 
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
      password: ['', Validators.required],
    });
  }

  ngOnInit() {
  }
  ionViewWillEnter(){
   this.warehouse = JSON.parse(localStorage.getItem('warehouse'));
   this.code=this.warehouse.Wid;
}
  btnLogin(){
    this.loadingservice.present();
    console.log(this.loginForm.value);
    this.isSubmitted = true;
    if(this.loginForm.valid){
      // this.router.navigate(['/dashboard']);

      this.sqlservice.getUsers(this.loginForm.value.username,this.loginForm.value.password).then((res:any)=>{
        console.log(res);
        console.log(res.rows);
        console.log(res.rows.length);
        if(res.rows.length=="0"){
          this.loadingservice.dismiss();
          alert("user not found/Invailed User Name.");

        }
        for(var i=0;i<res.rows.length;i++){
          console.log(i);
          console.log(res.rows.item(i));
          console.log(res.rows.item(i).UserName);
          let data={
            UserName:res.rows.item(i).UserName,
            UserId:res.rows.item(i).UserId,
            IsActive:res.rows.item(i).IsActive,
            UserCreatedDate:res.rows.item(i).UserCreatedDate,
            UserType:res.rows.item(i).UserType,
            PInBound:res.rows.item(i).PInBound,
            PPallet:res.rows.item(i).PPallet,
            POutBound:res.rows.item(i).POutBound,
            PSU:res.rows.item(i).PSU,
            PSA:res.rows.item(i).PSA,
            PP:res.rows.item(i).PP,
            PPB:res.rows.item(i).PPB,
            PRET:res.rows.item(i).PRET,
            ManagerId:res.rows.item(i).ManagerId,
          }
          console.log(data,"data");
          this.logindata=[];
          this.logindata.push(data);
          console.log(this.logindata);
          
          if(res.rows.length==(i+1)){
            this.loadingservice.dismiss();
            localStorage.setItem("warehouselogin","Yes");
            localStorage.setItem("warehouseloginDetails",JSON.stringify(data));
            // this.router.navigate(['/dashboard']);
            localStorage.setItem("Login",JSON.stringify("Yes"));
            this.router.navigateByUrl('/dashboard',{ replaceUrl: true });
          }
        }
        // this.router.navigate(['/dashboard']);

      })
    }else{
      // alert("Please enter Details");
      this.loadingservice.dismiss();
      return false;
    }
   
  }
  btnExit(){
    this.router.navigate(['/warehouse-selection'])
  }
  get errorControl() {
    return this.loginForm.controls;
  }
  setInputFocus(ev){
    console.log("focus");
    // this.content.scrollToTop(300);
  }
}
