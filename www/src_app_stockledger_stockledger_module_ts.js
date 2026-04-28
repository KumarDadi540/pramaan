(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockledger_stockledger_module_ts"],{

/***/ 27525:
/*!***********************************************************!*\
  !*** ./src/app/stockledger/stockledger-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockledgerPageRoutingModule": () => (/* binding */ StockledgerPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _stockledger_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stockledger.page */ 94766);




const routes = [
    {
        path: '',
        component: _stockledger_page__WEBPACK_IMPORTED_MODULE_0__.StockledgerPage
    }
];
let StockledgerPageRoutingModule = class StockledgerPageRoutingModule {
};
StockledgerPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], StockledgerPageRoutingModule);



/***/ }),

/***/ 49514:
/*!***************************************************!*\
  !*** ./src/app/stockledger/stockledger.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockledgerPageModule": () => (/* binding */ StockledgerPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _stockledger_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stockledger-routing.module */ 27525);
/* harmony import */ var _stockledger_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stockledger.page */ 94766);







let StockledgerPageModule = class StockledgerPageModule {
};
StockledgerPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _stockledger_routing_module__WEBPACK_IMPORTED_MODULE_0__.StockledgerPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_stockledger_page__WEBPACK_IMPORTED_MODULE_1__.StockledgerPage]
    })
], StockledgerPageModule);



/***/ }),

/***/ 94766:
/*!*************************************************!*\
  !*** ./src/app/stockledger/stockledger.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockledgerPage": () => (/* binding */ StockledgerPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_stockledger_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./stockledger.page.html */ 8011);
/* harmony import */ var _stockledger_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stockledger.page.scss */ 80081);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);







let StockledgerPage = class StockledgerPage {
    constructor(formBuilder, router, api) {
        this.formBuilder = formBuilder;
        this.router = router;
        this.api = api;
        this.datatablefinalData = [];
        this.datatableData = [];
        this.totalIn = 0;
        this.totalOut = 0;
        this.InQty = 0;
        this.OutQty = 0;
        this.closing = 0;
        this.show = false;
        this.newSL = this.formBuilder.group({
            // storelocation: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
            fromDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            toDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            itemid: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
            // opening:['', Validators.required] ,
            // closing:['', Validators.required] 
        });
    }
    get errorControl() {
        return this.newSL.controls;
    }
    ngOnInit() {
    }
    btnDisplay() {
        this.isSubmitted = true;
        if (this.newSL.valid) {
            var fromdate = new Date(this.newSL.value.fromDate);
            var fromdate1 = (fromdate.getMonth() + 1) + '/' + fromdate.getDate() + '/' + fromdate.getFullYear();
            var todate = new Date(this.newSL.value.toDate);
            var todate1 = (todate.getMonth() + 1) + '/' + todate.getDate() + '/' + todate.getFullYear();
            console.log(todate1, fromdate1);
            console.log({
                StoreLocation: this.warehousedetails.StoreLocation,
                WareHouseId: this.warehousedetails.Wid,
                ToDate: todate1,
                FromDate: fromdate1,
                Itemid: this.newSL.value.itemid
            });
            this.api.stockledger({
                StoreLocation: this.warehousedetails.StoreLocation,
                WareHouseId: this.warehousedetails.Wid,
                ToDate: todate1,
                FromDate: fromdate1,
                Itemid: this.newSL.value.itemid
                //  StoreLocation:"ARAM-HYD",
                //   WareHouseId:"Y102",
                //   ToDate:"12/06/2021",
                //   FromDate:"12/06/2019",
                //   Itemid:"6"
            }).subscribe((res) => {
                console.log(res);
                console.log(res);
                if (res.status == "success") {
                    this.data = res.Data;
                    console.log(this.data);
                    this.InQty = 0;
                    this.OutQty = 0;
                    for (let i = 0; i < this.data.length; i++) {
                        console.log(this.data[i].InQty);
                        this.InQty = this.InQty + this.data[i].InQty;
                        console.log(this.InQty);
                        this.OutQty = this.OutQty + this.data[i].OutQty;
                    }
                }
                this.api.stockOpening({
                    // StoreLocation:"ARAM-HYD",
                    // WareHouseId:"Y102",
                    // ToDate:"12/06/2021",
                    // FromDate:"12/06/2019",
                    // Itemid:"6"
                    StoreLocation: this.warehousedetails.StoreLocation,
                    WareHouseId: this.warehousedetails.Wid,
                    ToDate: todate1,
                    FromDate: fromdate1,
                    Itemid: this.newSL.value.itemid
                }).subscribe((res) => {
                    console.log(res);
                    this.closing = 0;
                    this.opening = 0;
                    if (res.status == "success") {
                        this.show = true;
                        this.opening = res.Data[0].Opening;
                        console.log(this.opening);
                        this.closing = this.opening + this.InQty - this.OutQty;
                    }
                });
            });
        }
        else {
            alert("Please Enter Details");
            return false;
        }
        // this.datatablefinalData=[]
        //   this.totalIn=0
        //   this.totalOut=0
        //   this.fromAndToDaeComparision()
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    changeFromDate(value) {
        console.log("from date");
        this.fromDateSelected = new Date(value);
    }
    changeToDate(value) {
        console.log("to date");
        this.toDateSelected = new Date(value);
    }
    ionViewWillEnter() {
        this.api.getProducts().subscribe((res) => {
            console.log(res, "res");
            this.Products = res.products;
        });
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        console.log(this.warehousedetails);
    }
};
StockledgerPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService }
];
StockledgerPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-stockledger',
        template: _raw_loader_stockledger_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_stockledger_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], StockledgerPage);



/***/ }),

/***/ 80081:
/*!***************************************************!*\
  !*** ./src/app/stockledger/stockledger.page.scss ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".padding {\n  padding: 15px;\n  text-align: right;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: cornsilk;\n}\n\nion-input {\n  border: 1px solid;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInN0b2NrbGVkZ2VyLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGFBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksNkJBQUE7RUFDQSxXQUFBO0FBRUo7O0FBQUE7RUFDSSxpQkFBQTtFQUNBLFdBQUE7QUFHSjs7QUFEQTtFQUNJLFlBQUE7QUFJSjs7QUFEQTtFQUNJLHNCQUFBO0FBSUo7O0FBRkE7RUFDSSxpQkFBQTtBQUtKIiwiZmlsZSI6InN0b2NrbGVkZ2VyLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5wYWRkaW5ne1xuICAgIHBhZGRpbmc6IDE1cHg7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG59XG4uaW5wdXRhbGlnbntcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbiAgICBtYXJnaW46IDFweDtcbn1cbi5hbGlnbm1lbnR7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgbWFyZ2luOiA1cHg7XG59XG4uaW9uYnRuMXtcbiAgICBmbG9hdDogcmlnaHQ7XG59XG5cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBjb3Juc2lsaztcbn1cbmlvbi1pbnB1dHtcbiAgICBib3JkZXI6IDFweCBzb2xpZDtcbn1cbiAiXX0= */");

/***/ }),

/***/ 8011:
/*!*****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockledger/stockledger.page.html ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Stock Ledger</ion-title>\n  </ion-toolbar>\n  <form [formGroup]=\"newSL\">\n    <ion-row>\n      <ion-col size=\"3\">\n        <p class=\"alignment\" style=\"text-align: left;padding-left: 8px;\">Items:</p>\n      </ion-col>\n      <ion-col size=\"9\">\n        <ion-select class=\"width100 ionselectborder\"  formControlName=\"itemid\" multiple=\"false\"  placeholder=\"choose\"> \n          <ion-select-option  *ngFor=\"let data of this.Products\" value=\"{{data.ProductID}}\">{{data.ProductCode}}</ion-select-option>\n        </ion-select>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"2.5\" class=\"padding\">From:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MMM-DD\" formControlName=\"fromDate\" placeholder=\"Select Date\" (ionChange)=\"changeFromDate($event)\" ></ion-datetime>  \n      </ion-col>\n      <ion-col size=\"1.5\"  class=\"padding\" style=\"padding: 15px 0px;\">To:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MMM-DD\"  formControlName=\"toDate\" placeholder=\"Select Date\" (ionChange)=\"changeToDate($event)\" ></ion-datetime>  \n      </ion-col>\n    </ion-row>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.fromDate.errors?.required\">\n      Please select from date.\n    </div>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.toDate.errors?.required\">\n      Please select to date.\n    </div>\n    </form>\n    <div class=\"btn-group\" style=\"padding-right: 7px;text-align:right;\">\n      <ion-button class=\"iongreenbutton\" (click)=\"btnDisplay()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-header>\n<ion-content class=\"contentbg\">\n  <br> \n  \n  \n  \n\n  <div *ngIf=\"this.show\">\n    <ion-row class=\"ionrowborder width100\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n       <ion-col size=\"4\"  class=\"ioncolborderleft\">ProductCode</ion-col>\n      <ion-col size=\"3\"  class=\"ioncolborderleft\">InQty</ion-col>\n      <ion-col size=\"3\">OutQty</ion-col>\n    \n   </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.data;let i=index;\"> \n          <ion-col size=\"2\" class=\"ioncolborderleft\">{{i}}</ion-col>\n           <ion-col size=\"4\"  class=\"ioncolborderleft\">{{data.ProductCode}}</ion-col>\n          <ion-col size=\"3\"  class=\"ioncolborderleft\">{{data.InQty}}</ion-col>\n          <ion-col size=\"3\">{{data.OutQty}}</ion-col>\n        \n    </ion-row>\n  </div>\n\n\n  \n  \n  \n  </ion-content>\n  <ion-footer class=\"footerbg\">\n    <ion-row>\n      <ion-col size=\"4\">\n        <p >Opening:</p>\n      </ion-col>\n      <ion-col size=\"8\">\n        <ion-input type=\"text\" value=\"{{this.opening}}\" Maxlength =\"20\">\n          </ion-input>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"4\">\n        <p >Closing:</p>\n      </ion-col>\n      <ion-col size=\"8\">\n        <ion-input type=\"text\" value=\"{{this.closing}}\" Maxlength =\"20\">\n          </ion-input>\n      </ion-col>\n    </ion-row>\n    <ion-row>\n      <ion-col size=\"3\" >Total In:</ion-col>\n      <ion-col  size=\"3\">\n        <ion-input type=\"text\" value=\"{{this.InQty}}\" Maxlength =\"20\"></ion-input>\n  \n      </ion-col>\n      <ion-col size=\"3\" >Total Out:</ion-col>\n      <ion-col  size=\"3\">\n        <ion-input  type=\"text\" value=\"{{this.OutQty}}\" Maxlength =\"20\"></ion-input>\n      </ion-col>\n    </ion-row>\n    <div class=\"btn-group\" style=\"padding-right: 7px;\">\n       <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n       </ion-button>\n    </div>\n  </ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockledger_stockledger_module_ts.js.map