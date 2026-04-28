import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Chart } from 'chart.js';
import { SqlService } from '../services/sql.service';
import { HhtDatabaseService } from '../services/hht-database.service';

@Component({
  selector: 'app-day-statistics',
  templateUrl: './day-statistics.page.html',
  styleUrls: ['./day-statistics.page.scss'],
})
export class DayStatisticsPage implements OnInit,AfterViewInit {
DSform:FormGroup
isSubmitted: boolean;
datatablefinalData: any=[];
products=[{
  productName:"product 1",
  date:"2021-08-04",
  source:"Device"
},
{
  productName:"product 2",
  date:"2021-08-04",
  source:"Device"
},{
  productName:"product 3",
  date:"2021-08-04",
  source:"Device"
},{
  productName:"product 4",
  date:"2021-08-04",
  source:"Device"
},{
  productName:"product 5",
  date:"2021-08-04",
  source:"Device"
}]
  myDate: string;
  @ViewChild('barCanvas') private barCanvas: ElementRef;

  barChart: any;
 
  colorArray: any;
  warehousedetails: any;
  CountPallet: any;
  CountInbound: any;
  CountOutBound: any;
  show: boolean=false;
  SeletedProductName:any;
  constructor(public formBuilder:FormBuilder,
    public router:Router,
    public SqlService:SqlService,
    public api:HhtDatabaseService
    ) { 
    this.DSform = this.formBuilder.group({
      date:['',Validators.required],
      source:['',Validators.required]
    })
  }
  get errorControl() {
    return this.DSform.controls;
  }
  ngOnInit() {
  }
  ngAfterViewInit() {
    // this.barChartMethod();
  }
  
  // barChartMethod() {
  //   this.barChart = new Chart(this.barCanvas.nativeElement, {
  //     type: 'bar',
  //     data: {
  //       labels: ['BJP', 'INC', 'AAP', 'CPI', 'CPI-M', 'NCP'],
  //       datasets: [{
  //         label: '# of Votes',
  //         data: [200, 50, 30, 15, 20, 34],
  //         backgroundColor: [
  //           'rgba(255, 99, 132, 0.2)',
  //           'rgba(54, 162, 235, 0.2)',
  //           'rgba(255, 206, 86, 0.2)',
  //           'rgba(75, 192, 192, 0.2)',
  //           'rgba(153, 102, 255, 0.2)',
  //           'rgba(255, 159, 64, 0.2)'
  //         ],
  //         borderColor: [
  //           'rgba(255,99,132,1)',
  //           'rgba(54, 162, 235, 1)',
  //           'rgba(255, 206, 86, 1)',
  //           'rgba(75, 192, 192, 1)',
  //           'rgba(153, 102, 255, 1)',
  //           'rgba(255, 159, 64, 1)'
  //         ],
  //         borderWidth: 1
  //       }]
  //     },
  //     options: {
  //       scales: {
  //         yAxes: [{
  //           ticks: {
  //             beginAtZero: true
  //           }
  //         }]
  //       }
  //     }
  //   });
  // }
  selecttag(val){
 
  }
  btnDisplay(){
    this.isSubmitted=true;
    if(this.DSform.valid){
      if(this.DSform.value.source=="Device"){
        var today = new Date(this.DSform.value.date); 
        var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
        var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
        let data1= date + ' '+ time;
        var today1 = new Date(this.DSform.value.date);
        var date1 = today1.getFullYear()+'-'+(today1.getMonth()+1)+'-'+today1.getDate();
        var time1 = today1.getHours()+':'+today1.getMinutes()+':'+today1.getSeconds();
        let data2= date1 + ' '+ time1;
        console.log(data1,data2);
        let data3=date+" 00:00:00";
        let data4=date1+" 23:59:00";
        this.SqlService.getCountofPallet(data3,data4,this.warehousedetails.Wid).then((resPallet:any)=>{
            this.CountPallet=resPallet.row.item(0).count; 
            this.show=true;
          })
        this.SqlService.getcountofinbound(data3,data4,this.warehousedetails.Wid).then((resInbound:any)=>{
          this.CountInbound=resInbound.row.item(0).count; 
          this.show=true;
        })
        this.SqlService.getcountofOutBound(data3,data4,this.warehousedetails.Wid).then((resOutbound:any)=>{
          this.CountOutBound=resOutbound.row.item(0).count; 
          this.show=true;
        })
      }else{
        var today = new Date(this.DSform.value.date); 
        var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
        var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
        let data1= date + ' '+ time;
        var today1 = new Date(this.DSform.value.date);
        var date1 = today1.getFullYear()+'-'+(today1.getMonth()+1)+'-'+today1.getDate();
        var time1 = today1.getHours()+':'+today1.getMinutes()+':'+today1.getSeconds();
        let data2= date1 + ' '+ time1;
        console.log(data1,data2);
        let data3=date+" 00:00:00";
        let data4=date1+" 23:59:00";
        this.api.daystasticks(
          {
        FromPickDate:data3,
        ToPickDate:data4,
        WareHouseId:this.warehousedetails.Wid
        }
      //   {
      //     FromPickDate:"2021-11-20 00:00:00",
      //         ToPickDate:"2021-11-20 23:59:00",
      //         WareHouseId:"A702"
      // }
        ).subscribe((res:any)=>{
         console.log(res);
         this.show=true;
         this.CountInbound=res[0].tblInBooundMainData[0];
         this.CountOutBound=res[1].tblOutBoundMainData[0];
         this.CountPallet=res[2].tblPalletMainData[0];
         
        })
       
      }
     
    }else{
      alert("Please Select The Source.");
      return false;
    }
  }
  btnExit(){
   this.router.navigate(['/dashboard'])
  }
  ionViewWillEnter(){
    this.myDate = new Date().toString(); 

    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
 
  }

  
}
