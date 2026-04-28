import { ModalController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { SqlService } from '../../services/sql.service';
import { FormBuilder,FormGroup,Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.page.html',
  styleUrls: ['./new-user.page.scss'],
})
export class NewUserPage implements OnInit {
  selected:any;
  users: any=[];
  usersdata: any=[];
  newuser:FormGroup;
  isSubmitted: boolean;
  checkboxvaluestring: number=0;
  constructor(
    public modal :ModalController,
    public sqlservice:SqlService,
    public route:Router,
    public formBuilder:FormBuilder){
    this.newuser = this.formBuilder.group({
      username: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
      password: ['', Validators.required],
      usertype:['', Validators.required],
      manager:['', Validators.required] 
    });
  
   }

  ngOnInit() {
  }
  ionViewWillEnter(){
    this.sqlservice.getallUsers().then((res:any)=>{
      console.log(res); 
      this.users=[];
      for(var i=0;i<res.rows.length;i++){
      console.log(i,"i");      
      this.users.push(res.rows.item(i));
      console.log(this.users,"users")
      if(i==(res.rows.length-1)){
        this.usersdata=this.users;
      }
      }
    })
  

  }
  btnOk(){
    this.isSubmitted = true;
    if(this.newuser.valid){
      let data={
        UserName:this.newuser.value.username,
        UserPWD:this.newuser.value.password,
        UserType: this.newuser.value.usertype,
        ManagerId:parseInt(this.newuser.value.manager),
        IsActive:this.checkboxvaluestring      
      }
      console.log(data,"data")
     // checking user is already exists
     debugger;
      this.sqlservice.getUsersDwithUserName(this.newuser.value.username).then((res:any)=>{
        console.log(res.rows.length);
        if(res.rows.length=="0"){
          this.sqlservice.insertNewuserdata(data).then((res1:any)=>{
            // console.log(res1.rows);
            // console.log(res1.rows.item(0));
             alert("user created successfully.");
             this.modal.dismiss({ 
              'dismissed': true
            }); 
            //  this.newuser.reset();
            //  this.isSubmitted=false;

          }).catch((err)=>{
            console.log(err);

          });
        }else{
          alert("User Already Exists");
        }
      })

    }else{
      // alert("Please enter Details");
      return false;
    }

  }
  btnCancel(){
    this.modal.dismiss({ 
      'dismissed': true
    }); 
  }
  checkboxvalue(ev){
    console.log(ev.detail.checked);
    if(ev.detail.checked==true){ 
       this.checkboxvaluestring=1;
    }else{
      this.checkboxvaluestring=0;
    }

  }
  get errorControl() {
    return this.newuser.controls;
  }
}
