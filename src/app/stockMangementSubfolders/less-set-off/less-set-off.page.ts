import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-less-set-off',
  templateUrl: './less-set-off.page.html',
  styleUrls: ['./less-set-off.page.scss'],
})
export class LessSetOffPage implements OnInit {
datatablefinalData:any;
  constructor(public router :Router) { }

  ngOnInit() {
  }
  btnNew(){

  }
  btnExt(){
    this.router.navigate(['/stock-management'])
  }
  btnClick(){

  }
}
