import { ModalController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NewUserPage } from '../new-user/new-user.page';
import { SqlService } from '../../services/sql.service';
import { EdituserPage } from '../edituser/edituser.page';

@Component({
  selector: 'app-users',
  templateUrl: './users.page.html',
  styleUrls: ['./users.page.scss'],
})
export class UsersPage implements OnInit {
  users: any=[];
  usersdata: any=[];
  test: any;
  count: number=0;
  selecteduser: any;

  constructor(
    public router:Router,
    public newModal:ModalController,
    public Modal:ModalController,
    public sqlservice: SqlService
  ) { }
  ngOnInit(){

  }
  ionViewWillEnter() {
    this.sqlservice.getuserscount().then((res:any)=>{
      this.count=res.rows.item(0).count; 
       console.log(this.count,"this.count")
    })
    this.sqlservice.getallUsers().then((res:any)=>{
      console.log(res);
      this.users=[]; 
      for(var i=0;i<res.rows.length;i++){
        console.log(i,"i"); 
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
          UserPWD:res.rows.item(i).UserPWD
        }
        console.log(data,"data")
        this.users.push(data);
        console.log(this.users,"users")
        if(i==res.rows.length-1){
          this.usersdata=this.users;
        }
      }
    })
  }
 async btnNew(){
   const modal = await this.newModal.create({ 
      component:NewUserPage,
      cssClass:'mastersCreateUser1'
      });
      let dataReturned;
    //ondismiss parent page refresh  
    modal.onDidDismiss().then((modalData) => {
       dataReturned = modalData.data;
      console.log(dataReturned.dismissed);
      this.ionViewWillEnter();
    });
    return await modal.present(); 
  }
  select(user){ 
    this.usersdata.map((e:any)=>{
      console.log(e.UserId,user.UserId)
     if(e.UserId==user.UserId){
      console.log(e);
      if(e.selected==true){
        e.selected=false; 
        this.selecteduser="";
      }
      else{ 
        e.selected=true;  
        this.selecteduser=e;  
      }
     }else{
      e.selected=false; 
     } 
    })
  }
 async btnEdit(){
   console.log(this.selecteduser);
    if(this.selecteduser==undefined){
      alert("please select user.");
    }else{
      console.log(this.selecteduser);
      console.log(JSON.stringify(this.selecteduser));

      const modal = await this.Modal.create({
        component:EdituserPage,
        cssClass:'mastersCreateUser',
        componentProps: { value:  JSON.stringify(this.selecteduser)},
      })
      let dataReturned;
      //ondismiss parent page refresh  
      modal.onDidDismiss().then((modalData) => {
        dataReturned = modalData.data;
        console.log(dataReturned.dismissed);
        this.ionViewWillEnter();
      });
      return await modal.present();
    }
  }
  btnAccess(){

  }
  btnExit(){
    this.router.navigate(['/dashboard'])
  }
}
