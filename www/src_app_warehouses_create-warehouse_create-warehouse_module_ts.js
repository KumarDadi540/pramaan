(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_warehouses_create-warehouse_create-warehouse_module_ts"],{

/***/ 12530:
/*!********************************************************************************!*\
  !*** ./src/app/warehouses/create-warehouse/create-warehouse-routing.module.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehousePageRoutingModule": () => (/* binding */ CreateWarehousePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _create_warehouse_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create-warehouse.page */ 3521);




const routes = [
    {
        path: '',
        component: _create_warehouse_page__WEBPACK_IMPORTED_MODULE_0__.CreateWarehousePage
    }
];
let CreateWarehousePageRoutingModule = class CreateWarehousePageRoutingModule {
};
CreateWarehousePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], CreateWarehousePageRoutingModule);



/***/ }),

/***/ 21700:
/*!************************************************************************!*\
  !*** ./src/app/warehouses/create-warehouse/create-warehouse.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehousePageModule": () => (/* binding */ CreateWarehousePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _create_warehouse_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create-warehouse-routing.module */ 12530);
/* harmony import */ var _create_warehouse_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create-warehouse.page */ 3521);







let CreateWarehousePageModule = class CreateWarehousePageModule {
};
CreateWarehousePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _create_warehouse_routing_module__WEBPACK_IMPORTED_MODULE_0__.CreateWarehousePageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_create_warehouse_page__WEBPACK_IMPORTED_MODULE_1__.CreateWarehousePage]
    })
], CreateWarehousePageModule);



/***/ }),

/***/ 3521:
/*!**********************************************************************!*\
  !*** ./src/app/warehouses/create-warehouse/create-warehouse.page.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehousePage": () => (/* binding */ CreateWarehousePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_create_warehouse_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./create-warehouse.page.html */ 23614);
/* harmony import */ var _create_warehouse_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create-warehouse.page.scss */ 25584);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);









let CreateWarehousePage = class CreateWarehousePage {
    constructor(modal, formBuilder, sqlservice, route, api) {
        this.modal = modal;
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.route = route;
        this.api = api;
        this.mMulti = false;
        this.createwarehouseform = this.formBuilder.group({
            code: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            hprefix: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            sl: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            area: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            // networkmode:['', Validators.required]
        });
    }
    ngOnInit() {
    }
    btnOk() {
        // this.modal.dismiss()
        console.log(this.createwarehouseform.value);
        this.isSubmitted = true;
        if (this.createwarehouseform.valid) {
            // if(this.createwarehouseform.value.networkmode=="offline"){
            this.sqlservice.getcompaniesdeatilsbyname(this.createwarehouseform.value.name, this.createwarehouseform.value.code).then((resnew) => {
                if (resnew.rows.length == "0") {
                    this.sqlservice.insertNewcompanie(this.createwarehouseform.value).then((res) => {
                        console.log(res);
                        alert("warehouse created successfully.");
                        this.createwarehouseform.reset();
                        this.isSubmitted = false;
                        this.route.navigate(["/warehouse-selection"]);
                    }).catch((err) => {
                        console.log(err);
                    });
                }
                else {
                    alert("warehouse already exists");
                }
            });
            // }else{
            //   this.api.checkwharehosue({WareHouseCode:this.createwarehouseform.value.code}).subscribe((res:any)=>{
            //    console.log(res); 
            //    if(res.message=="data not found"){
            //     this.sqlservice.getcompaniesdeatilsbyname(this.createwarehouseform.value.name,this.createwarehouseform.value.code).then((resnew:any)=>{
            //       if(resnew.rows.length=="0"){
            //         this.sqlservice.insertNewcompanie(this.createwarehouseform.value).then((res:any)=>{
            //           console.log(res);
            //           alert("warehouse created successfully.");
            //           this.createwarehouseform.reset();
            //           this.isSubmitted = false;
            //         }).catch((err:any)=>{
            //           console.log(err);
            //         })
            //       }else{
            //         alert("warehouse already exists");
            //       }
            //      }) 
            //    }else{
            //      alert("warehouse already exsits.");
            //    }
            //   },(err:any)=>{
            //    alert(err)
            //   })
            // }
        }
        else {
            // alert("Please enter Details");
            return false;
        }
    }
    btncancel() {
        // this.modal.dismiss();
        this.route.navigate(["/warehouse-selection"]);
    }
    get errorControl() {
        return this.createwarehouseform.controls;
    }
};
CreateWarehousePage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.ModalController },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService }
];
CreateWarehousePage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-create-warehouse',
        template: _raw_loader_create_warehouse_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_create_warehouse_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], CreateWarehousePage);



/***/ }),

/***/ 25584:
/*!************************************************************************!*\
  !*** ./src/app/warehouses/create-warehouse/create-warehouse.page.scss ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".title {\n  text-align: center;\n  font-weight: bold;\n  color: white;\n  background: cornflowerblue;\n  margin: 0px;\n  padding: 3px;\n}\n\n.singleInfield {\n  width: -webkit-fill-available;\n  padding: 7px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.textalign {\n  text-align: right;\n}\n\n.rediobtnSize {\n  height: 20px;\n  width: 20px;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNyZWF0ZS13YXJlaG91c2UucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksa0JBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7RUFDQSwwQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQ0o7O0FBR0E7RUFDSSw2QkFBQTtFQUNBLFlBQUE7QUFBSjs7QUFFQTtFQUNJLHFCQUFBO0FBQ0o7O0FBQ0E7RUFDSSxpQkFBQTtBQUVKOztBQUFBO0VBQ0ksWUFBQTtFQUNBLFdBQUE7RUFDQSxzQkFBQTtBQUdKIiwiZmlsZSI6ImNyZWF0ZS13YXJlaG91c2UucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnRpdGxle1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgYmFja2dyb3VuZDogY29ybmZsb3dlcmJsdWU7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgcGFkZGluZzogM3B4O1xufVxuXG5cbi5zaW5nbGVJbmZpZWxke1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIHBhZGRpbmc6N3B4O1xufVxuLmNvbnRlbnRiZ3tcbiAgICAtLWJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4udGV4dGFsaWdue1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xufVxuLnJlZGlvYnRuU2l6ZXtcbiAgICBoZWlnaHQ6MjBweDtcbiAgICB3aWR0aDoyMHB4O1xuICAgIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG59XG5cbiJdfQ== */");

/***/ }),

/***/ 23614:
/*!**************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/warehouses/create-warehouse/create-warehouse.page.html ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Details</ion-title>\n  </ion-toolbar> \n</ion-header>\n<ion-content  class=\"contentbg\">\n     <br>\n     <form  [formGroup]=\"createwarehouseform\">\n    <ion-row>\n      <ion-col size=\"2.2\" class=\"textalign\">\n        Code:\n      </ion-col>\n      <ion-col size=\"4\">\n        <input type=\"text\" class=\"singleInfield\" formControlName=\"code\" style=\"width: -webkit-fill-available;\">\n        <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.code.errors?.required\">\n          Please Enter WH Code.\n        </div>\n      </ion-col>\n      <ion-col size=\"3\" class=\"textalign\">\n        H Prefix:\n      </ion-col>\n      <ion-col size=\"2.5\">\n       <input type=\"text\" class=\"singleInfield\" formControlName=\"hprefix\" style=\"width: -webkit-fill-available;\">\n       <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.hprefix.errors?.required\">\n        Please Enter H Prefix.\n       </div>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"2.2\" class=\"textalign\">\n        S.L:\n      </ion-col>\n      <ion-col size=\"9.6\">\n        <input type=\"text\" formControlName=\"sl\" class=\"singleInfield\">\n        <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.sl.errors?.required\">\n         Please Enter S.L.\n         </div>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"2.2\" class=\"textalign\">\n        Name:\n      </ion-col>\n      <ion-col size=\"9.6\">\n        <input type=\"text\" formControlName=\"name\" class=\"singleInfield\">\n        <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.name.errors?.required\">\n          Please Enter WH Name.\n          </div>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"2.2\" class=\"textalign\">\n        Area:\n      </ion-col>\n      <ion-col size=\"9.6\">\n        <input formControlName=\"area\" type=\"text\" class=\"singleInfield\">\n        <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.area.errors?.required\">\n          Please Enter Area Name.\n          </div>\n      \n      </ion-col>\n    </ion-row>\n \n      <!-- <ion-radio-group formControlName=\"networkmode\" >\n    <ion-row>\n      <ion-col size=\"6\">\n        <ion-item  lines=\"none\" class=\"ion-text-right\" style=\"--background: transparent;\">          \n          <ion-radio value=\"online\"  style=\"margin-left: 36px;\"></ion-radio>\n          <ion-label> On-Line</ion-label>\n        </ion-item>\n      </ion-col>\n      <ion-col size=\"6\">\n        <ion-item  lines=\"none\"  class=\"ion-text-right\"  style=\"--background: transparent;\">          \n          <ion-radio value=\"offline\" style=\"margin-left: 36px;\"></ion-radio>\n          <ion-label>Off-Line</ion-label>\n        </ion-item>\n      </ion-col>\n    </ion-row>\n   \n\n   \n    </ion-radio-group> -->\n    <!-- <ion-row>\n      <ion-col>\n    <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.networkmode.errors?.required\">\n      Please Select NetworkMode.\n      </div>\n    </ion-col>\n    </ion-row> -->\n    <ion-row>\n      <ion-col size=\"12\" style=\"text-align:right;\">\n        <ion-button class=\"iongreenbutton\" (click)=\"btnOk()\">\n          <ion-icon name=\"checkmark-outline\"></ion-icon>      \n        </ion-button>\n      <!-- </ion-col>\n      <ion-col size=\"4\"> -->\n        <ion-button  class=\"ionredbutton\" (click)=\"btncancel()\">\n          <ion-icon name=\"close-outline\"></ion-icon>\n        </ion-button>\n    \n      </ion-col>\n    </ion-row>\n    <!-- <p style=\"text-align: right;\">\n      <ion-button class=\"btnText\" (click)=\"btnOk()\">OK</ion-button>\n      <ion-button class=\"btnText\" (click)=\"btncancel()\">Cancel</ion-button>\n    </p> -->\n  </form>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_warehouses_create-warehouse_create-warehouse_module_ts.js.map