import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { HhtDatabaseService } from '../../services/hht-database.service';
 
@Component({
  selector: 'app-replacedetail',
  templateUrl: './replacedetail.page.html',
  styleUrls: ['./replacedetail.page.scss'],
})
export class ReplacedetailPage implements OnInit {
  @ViewChild('input') myInput ;
  @Input() Data: any;
  replacedetails:FormGroup;
  detailsdata: any;
  replacedatapushtoarray: any=[];
  storedOuterId: any;
  submitted: boolean;
  constructor(public formBuilder:FormBuilder,
    public api:HhtDatabaseService,
     public Modal:ModalController) { 
    this.replacedetails = this.formBuilder.group({      
      Data: ['', Validators.required]
    })
   }

  ngOnInit() {
  }
  submit(){
    this.submitted=true;
    if(this.replacedetails.valid){
      this.detailsdata=JSON.parse(localStorage.getItem("replacedetails"));
      if(this.detailsdata==null||this.detailsdata==''||this.detailsdata==undefined){
        let data= {NewOuterId:this.replacedetails.value.Data,StoredOuterId:this.storedOuterId};         
        this.replacedatapushtoarray.push(data);   
        // this.api.replacementsouterid({}).subscribe((res:any)=>{
        //     if(res.message=="No Data Found"){
              localStorage.setItem("replacedetails",JSON.stringify(this.replacedatapushtoarray));
              this.Modal.dismiss({ 
                'dismissed': true,
                componentProps: { notopen: "false" },
              }); 
            // }else{
            //   alert("Please")
            // }         
        // })                   
         
    }else{
      let countinnerid = JSON.parse(localStorage.getItem("replacedetails"))
      console.log(countinnerid); 
        let ismatch=0;
        for(let i=0;i<countinnerid.length;i++){
          console.log(countinnerid[i])
          if(countinnerid[i].NewOuterId==this.replacedetails.value.Data){
            ismatch=1;
          }
          if((i+1)==countinnerid.length){
            if(ismatch==1){
              alert("please enter different OuterId.");
              this.replacedetails.controls["Data"].reset();

          }else{
          let newinneridarray:any=[]
          for(let i = 0; i<countinnerid.length;i++){
            newinneridarray.push(countinnerid[i])
          }
          let data= {NewOuterId:this.replacedetails.value.Data,StoredOuterId:this.storedOuterId};         
           newinneridarray.push(data);
            console.log(newinneridarray); 
            let newarry=newinneridarray;  
            localStorage.setItem("replacedetails",JSON.stringify(newarry));
              this.Modal.dismiss({ 
                'dismissed': true,
                componentProps: { notopen: "false" },
              });
            
            }
          }
        }
    }

    }else{
      alert("Please Enter OuterId");
      return false;
    }
  }
  ionViewWillEnter(){
    setTimeout(() => {
      this.myInput.setFocus();
   
    }, 500);
    console.log(this.Data);
    this.storedOuterId=this.Data.OuterId;
  }
  close(){
    this.Modal.dismiss({ 
      'dismissed': true,
      componentProps: { notopen: "true" },
    }); 
  
  }
}
