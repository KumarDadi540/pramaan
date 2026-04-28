import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { SqlService } from 'src/app/services/sql.service';

@Component({
  selector: 'app-edituser',
  templateUrl: './edituser.page.html',
  styleUrls: ['./edituser.page.scss'],
})
export class EdituserPage implements OnInit {
  newuser:FormGroup;
  @Input() value: any; 
  users: any=[];
  usersdata: any=[];
  userdetails: any;
  username: any;
  password: any;
  usertype: any;
  manager: any;
  isSubmitted: boolean;
  name: any;
  constructor(
    public modal :ModalController,
    public sqlservice:SqlService,
    public route:Router,
    public formBuilder:FormBuilder){
    this.newuser = this.formBuilder.group({
      // username: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
      password: ['', Validators.required],
      // usertype:['', Validators.required],
      // manager:['', Validators.required] 
    });
    
  
  }

  ngOnInit() {
  }
  btnOk(){
    this.isSubmitted=true;
    console.log(this.newuser);
    if(this.newuser.valid){
      let UserId= this.userdetails.UserId;    
      this.sqlservice.updateuser(UserId ,this.newuser.value.password).then((res:any)=>{
        alert("successfully updated.");
          this.modal.dismiss({ 
      'dismissed': true,
      componentProps: { closebtn: "false" },
    }); 
      })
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
  ionViewWillEnter(){
    console.log(this.value);
   
    console.log(JSON.parse(this.value));
    this.userdetails= JSON.parse(this.value);
    this.name=this.userdetails.UserName;
    console.log(this.userdetails);
    // this.username=this.userdetails.UserName;
    this.password=this.userdetails.UserPWD; 
    // this.sqlservice.getallUsers1(this.userdetails.ProductID).then((res:any)=>{
    //   console.log(res); 
    //   this.users=[];
    //   for(var i=0;i<res.rows.length;i++){
    //   console.log(i,"i");      
    //   this.users.push(res.rows.item(i));
    //   console.log(this.users,"users")
    //   if(i==(res.rows.length-1)){
    //     this.usersdata=this.users;
    //   }
    //   }
    // })
  }
  get errorControl(){
    return this.newuser.controls;
  }
}
