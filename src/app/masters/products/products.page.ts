import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonInfiniteScroll, ModalController, AlertController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
import { SqlService } from '../../services/sql.service';
import { EditproductPage } from '../editproduct/editproduct.page';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
})
export class ProductsPage implements OnInit {
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  Products: any;
  term:any;
  length: number=0;
  productsdata: any=[];
  selecteddata: any;
  Productsforcompare: any;
  Productsnewcompare2: any;
  constructor(public router:Router,
    public alertController:AlertController,
    public Modal:ModalController,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService) { }

  ngOnInit() {
  }

  btnExit(){
    this.router.navigate(['/dashboard'])

  }
  loadData(event) {
    setTimeout(() => {
      console.log('Done');
      event.target.complete(); 
      if (this.Products.length == 1000) {
        event.target.disabled = true;
      }
    }, 500);
  }
  async btnEdit(){
    if(this.selecteddata==''){
      alert("please select edit storeLocation.");
    }else{

      const modal = await this.Modal.create({
        component:EditproductPage,
        cssClass:'editproductpage',
        componentProps: { value: JSON.stringify(this.selecteddata)},
      })
      let dataReturned;
      //ondismiss parent page refresh  
      modal.onDidDismiss().then((modalData) => {
        dataReturned = modalData.data;
        console.log(dataReturned.dismissed);
        if(modalData.data.componentProps.closebtn=="true"){
          
        }else{
          this.ionViewWillEnter();

        }
       
      });
      return await modal.present();
    }
  }
  btnImport(){
  
   this.sqlservice.getcountofproducts().then((rescount:any)=>{
    console.log(rescount.rows.item(0).count,"rescount.rows.count");
    if(rescount.rows.item(0).count=="0"){
      this.loaderservice.present();
      this.sqlservice.deletetblproducts().then((delres:any)=>{
           this.api.getProducts().subscribe((res:any)=>{
                 console.log(res);
                 if(res.status=="success"){
                   this.Products=res.products;
                   this.length=this.Products.length;
                   debugger;
                   for(let i=0;i<this.length;i++){
                   console.log(this.Products[i]);
                   this.sqlservice.inserttblproducts(this.Products[i]).then((res:any)=>{
                   
                   })
                   if((i+1)==this.length){
                    // this.ionViewWillEnter();
                     alert("Products Imported Successfully..");
                     this.loaderservice.dismiss();
                   }
                   } 
                 }
           },err=>{
           console.log(err);
           this.loaderservice.dismiss();
           })
      });
     }else{
      this.loaderservice.present();
      this.api.getProducts().subscribe((res:any)=>{
        console.log(res.products);
        if(res.status=="success"){
          this.Products=res.products;
          this.Productsforcompare=res.products;
          this.length=this.Products.length;
          // remove same data from two arrays
          const  array1 =  this.Productsforcompare;
            const array2 = this.Productsnewcompare2;
            const  array3 = array1.filter(entry1 => !array2.some(entry2 => entry1.ProductID === entry2.ProductId));
            console.log(array3);
            // end remove same data from two arrays
          if(array3.length=="0"){
            console.log("Bhavani")
            this.loaderservice.dismiss();
          }else{
            for(let i=0;i<array3.length;i++){
            console.log(array3[i]);
            this.sqlservice.inserttblproducts(array3[i]).then((res:any)=>{
          
            })
            if((i+1)==array3.length){
              // this.ionViewWillEnter();
              alert("Products Imported Successfully..");
              this.loaderservice.dismiss();
            }
            } 
          }
         
        }else{
          this.loaderservice.dismiss();
        }
      },err=>{
      console.log(err);
      this.loaderservice.dismiss();
      })
     }
   })
}
    ionViewWillEnter(){
     
      
    this.loaderservice.present();
    this.sqlservice.gettblproducts().then((res:any)=>{
    if(res.rows.length=="0"){
    this.Products=[];
    this.loaderservice.dismiss();
    }else{
    this.productsdata=[];
    for(var i=0;i<res.rows.length;i++){
    this.productsdata.push(res.rows.item(i));
    if(res.rows.length==(i+1)){
    this.Products=this.productsdata;
    this.Productsnewcompare2=this.productsdata;
    this.length=res.rows.length;
    this.loaderservice.dismiss();
    }
    }
    }
    })
    }
    select(data){
      this.Products.map((e:any)=>{
        if(e.ProductCode==data.ProductCode){
          if(e.selected==true){
            e.selected=false; 
            this.selecteddata='';
          }else{
            e.selected=true;
            this.selecteddata=e; 
            console.log(this.selecteddata,"this.selecteddata");
          }
        }else{
          e.selected=false; 
 
        }
      })

    }


async btnimportalert(){
  const alert = await this.alertController.create({ 
    header:'Import?',
    buttons: [{ 
      text: 'cancel' 
    }, {
      text: 'ok', 
      handler: () => {
      this.btnImport();
      }
    }]
    }); 
    await alert.present();
}
   
}
