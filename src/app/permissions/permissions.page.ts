import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-permissions',
  templateUrl: './permissions.page.html',
  styleUrls: ['./permissions.page.scss'],
})
export class PermissionsPage implements OnInit {

  constructor(public route:Router) { }

  ngOnInit() {
  }
  btnExit(){
    this.route.navigate(["/dashboard"]);

  }
}
