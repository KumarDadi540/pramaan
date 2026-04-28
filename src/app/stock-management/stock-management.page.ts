import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-stock-management',
  templateUrl: './stock-management.page.html',
  styleUrls: ['./stock-management.page.scss'],
})
export class StockManagementPage implements OnInit {

  constructor(public router:Router) { }

  ngOnInit() {
  }
  btnExit(){
    this.router.navigate(['/dashboard'])
  }
  btnExcessShort(){
    this.router.navigate(['/excess-or-short'])
  }
  btnReplacemmments(){
    this.router.navigate(['/replacements'])
  }
  excessSetoff(){
    this.router.navigate(['/excess-set-off'])
  }
  lessSetoff(){
    this.router.navigate(['/less-set-off'])
  }
  dcOrIdcReturns(){
    this.router.navigate(['/dc-or-idcreturns'])
  }
  DtoMain(){
    this.router.navigate(['/movementfrom-dt-m']);
  }
  MaintoD(){
    this.router.navigate(['/movementfrom-mt-d']);
  }
  ionViewWillEnter(){
    // removing local data
    localStorage.removeItem("movementDtoMain");
    localStorage.removeItem("movementMaintoD");
    localStorage.removeItem("flushstock");
    localStorage.removeItem("replacedetails");
    
  }
  whreturns(){
    this.router.navigate(['/whreturns'])
  }
  flushstock(){
    this.router.navigate(['/flushstock'])
  }
  stocketod(){
    this.router.navigate(['/stocketod']);
  }
}
