import { Component, OnInit, ViewChild } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { IonInfiniteScroll, ModalController } from '@ionic/angular';
import { AlertNewStorelocationPage } from '../alert-new-storelocation/alert-new-storelocation.page';
import { SqlService } from '../../services/sql.service';
import { EditstorelocationsPage } from '../editstorelocations/editstorelocations.page';
import { NewStorelocationPage } from '../new-storelocation/new-storelocation.page';

@Component({
  selector: 'app-storelocations',
  templateUrl: './storelocations.page.html',
  styleUrls: ['./storelocations.page.scss'],
})
export class StorelocationsPage implements OnInit {
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;

  
  StoreLocations1: any=[];
  StoreLocations: any;
  selectedstore: string='';
  stroelocationlength: string="0";
  StoreLocationsdata: any;
  constructor(public router:Router,
    public sqlservice:SqlService,
    public Modal:ModalController) { }

  ngOnInit() {
  }

  btnExit(){
    this.router.navigate(['/dashboard']);

  }
  loadData(event) {
    setTimeout(() => {
      console.log('Done');
      event.target.complete();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      if (this.StoreLocationsdata.length == 1000) {
        event.target.disabled = true;
      }
    }, 500);
  }
  
  async btnEdit(){
    // alert(this.selectedstore);
    if(this.selectedstore==''){
      alert("please select edit storeLocation.");
    }else{

      const modal = await this.Modal.create({
        component:EditstorelocationsPage,
        cssClass:'mastersCreateUser',
        componentProps: { value: this.selectedstore},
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
  ionViewWillEnter(){
    this.sqlservice.gettblStoreLocations().then((res:any)=>{
      console.log(res);
      console.log(res.rows.item)
      if(res.rows.length=="0"){
        this.stroelocationlength="0";
      }else{
         this.StoreLocations1=[];
        for(let i=0;i<res.rows.length;i++){
          console.log(res.rows.item(i))
            this.StoreLocations1.push(res.rows.item(i));
            if((i+1)==res.rows.length){
              this.StoreLocationsdata=this.StoreLocations1;
              console.log(this.StoreLocations);
             
              this.stroelocationlength=this.StoreLocationsdata.length;
            }
        }
      }
    })
  }
 async btnNew(){
    const modal = await this.Modal.create({
      component:NewStorelocationPage,
      cssClass:'mastersCreateUser'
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
  select(data){
    console.log(data);
    console.log(this.StoreLocationsdata);
    this.StoreLocationsdata.map(e=>{    
      console.log(e.StoreLocationId==data.StoreLocationId);
      console.log(e.StoreLocationId,data.StoreLocationId);
      
      if(e.StoreLocationId==data.StoreLocationId){ 
         if(e.selected==true){
          e.selected=false; 
          this.selectedstore="";
        }
        else{ 
          e.selected=true;  
          this.selectedstore=e.StoreLocationId;  
        }
      }
      else{ 
        e.selected=false; 
        // this.selectedstore="";        
      }
    })

  }
  
}
