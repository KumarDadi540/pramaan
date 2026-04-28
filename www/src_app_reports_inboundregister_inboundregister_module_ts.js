(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_reports_inboundregister_inboundregister_module_ts"],{

/***/ 91595:
/*!***************************************************************************!*\
  !*** ./src/app/reports/inboundregister/inboundregister-routing.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundregisterPageRoutingModule": () => (/* binding */ InboundregisterPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _inboundregister_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inboundregister.page */ 31096);




const routes = [
    {
        path: '',
        component: _inboundregister_page__WEBPACK_IMPORTED_MODULE_0__.InboundregisterPage
    }
];
let InboundregisterPageRoutingModule = class InboundregisterPageRoutingModule {
};
InboundregisterPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], InboundregisterPageRoutingModule);



/***/ }),

/***/ 90357:
/*!*******************************************************************!*\
  !*** ./src/app/reports/inboundregister/inboundregister.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundregisterPageModule": () => (/* binding */ InboundregisterPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _inboundregister_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inboundregister-routing.module */ 91595);
/* harmony import */ var _inboundregister_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inboundregister.page */ 31096);







let InboundregisterPageModule = class InboundregisterPageModule {
};
InboundregisterPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _inboundregister_routing_module__WEBPACK_IMPORTED_MODULE_0__.InboundregisterPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_inboundregister_page__WEBPACK_IMPORTED_MODULE_1__.InboundregisterPage]
    })
], InboundregisterPageModule);



/***/ }),

/***/ 31096:
/*!*****************************************************************!*\
  !*** ./src/app/reports/inboundregister/inboundregister.page.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundregisterPage": () => (/* binding */ InboundregisterPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_inboundregister_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./inboundregister.page.html */ 80654);
/* harmony import */ var _inboundregister_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inboundregister.page.scss */ 88431);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);










let InboundregisterPage = class InboundregisterPage {
    constructor(formBuilder, network, sqlservice, api, loaderservice, router) {
        this.formBuilder = formBuilder;
        this.network = network;
        this.sqlservice = sqlservice;
        this.api = api;
        this.loaderservice = loaderservice;
        this.router = router;
        this.inbounddata = [];
        this.length = 0;
        this.newSL = this.formBuilder.group({
            fromDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required],
            toDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required],
            source: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    btnDisplay() {
        this.loaderservice.present();
        //  this.date1= this.moment().format("dddd, MMMM Do YYYY, h:mm:ss a"); // "Sunday, February 14th 2010, 3:25:50 pm"
        var today = new Date(this.newSL.value.fromDate);
        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
        let data1 = date + ' ' + time;
        console.log(date);
        var today1 = new Date(this.newSL.value.toDate);
        var date1 = today1.getFullYear() + '-' + (today1.getMonth() + 1) + '-' + today1.getDate();
        var time1 = today1.getHours() + ':' + today1.getMinutes() + ':' + today1.getSeconds();
        let data2 = date1 + ' ' + time1;
        console.log(data1, data2);
        console.log(this.newSL.value);
        this.isSubmitted = true;
        if (this.newSL.valid) {
            if (this.newSL.value.source == "Device") {
                if (date == date1) {
                    let data3 = date + " 00:00:00";
                    let data4 = date1 + " 23:59:00";
                    debugger;
                    console.log(data3, data4);
                    this.sqlservice.inboundregister(data3, data4, this.warehousedetails.Wid).then((res) => {
                        console.log(res);
                        if (res.rows.length == "0") {
                            this.loaderservice.dismiss();
                            alert("No Data Found.");
                        }
                        else {
                            this.inbounddata = [];
                            this.inbounddata1 = '';
                            for (let i = 0; i < res.rows.length; i++) {
                                this.inbounddata.push(res.rows.item(i));
                                if ((i + 1) == res.rows.length) {
                                    this.loaderservice.dismiss();
                                    this.inbounddata1 = this.inbounddata;
                                    console.log(this.inbounddata1, "this.inbounddata1");
                                    this.show = true;
                                    this.length = this.inbounddata1.length;
                                }
                            }
                        }
                    });
                }
                else {
                    this.sqlservice.inboundregister(data1, data2, this.warehousedetails.Wid).then((res) => {
                        console.log(res);
                        if (res.rows.length == "0") {
                            this.loaderservice.dismiss();
                            alert("No Data Found.");
                        }
                        else {
                            this.inbounddata = [];
                            this.inbounddata1 = '';
                            for (let i = 0; i < res.rows.length; i++) {
                                this.inbounddata.push(res.rows.item(i));
                                if ((i + 1) == res.rows.length) {
                                    this.loaderservice.dismiss();
                                    this.inbounddata1 = this.inbounddata;
                                    console.log(this.inbounddata1, "this.inbounddata1");
                                    this.show = true;
                                    this.length = this.inbounddata1.length;
                                }
                            }
                        }
                    });
                }
            }
            else {
                if (this.network.type == "none") {
                    this.loaderservice.dismiss();
                    alert("Please Check Your Internet Connection.");
                }
                else {
                    debugger;
                    this.api.inboundmainregister({
                        FromPickDate: data1,
                        ToPickDate: data2,
                        WareHouseId: this.warehousedetails.Wid
                    }).subscribe((res) => {
                        console.log(res, "res");
                        this.inbounddata1 = '';
                        if (res.status == "success") {
                            this.loaderservice.dismiss();
                            this.inbounddata1 = res.tblInBooundMainData;
                            this.show = true;
                            this.length = this.inbounddata1.length;
                        }
                        else {
                            this.loaderservice.dismiss();
                            alert("No Information Found.");
                        }
                    });
                }
            }
        }
        else {
            this.loaderservice.dismiss();
            alert("Please Enter Details.");
            return false;
        }
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
    get errorControl() {
        return this.newSL.controls;
    }
};
InboundregisterPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router }
];
InboundregisterPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-inboundregister',
        template: _raw_loader_inboundregister_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_inboundregister_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], InboundregisterPage);



/***/ }),

/***/ 27359:
/*!******************************************************!*\
  !*** ./src/app/services/loadercontroller.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadercontrollerService": () => (/* binding */ LoadercontrollerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 80476);



let LoadercontrollerService = class LoadercontrollerService {
    constructor(loadingController) {
        this.loadingController = loadingController;
    }
    present() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = true;
            return yield this.loadingController.create({
                message: "please wait.",
                cssClass: 'SasiLoader'
            }).then(a => {
                a.present().then(() => {
                    console.log('presented');
                    if (!this.isLoading) {
                        a.dismiss().then(() => console.log('abort presenting'));
                    }
                });
            });
        });
    }
    dismiss() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = false;
            return yield this.loadingController.dismiss().then(() => console.log('dismissed'));
        });
    }
};
LoadercontrollerService.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.LoadingController }
];
LoadercontrollerService = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
        providedIn: 'root'
    })
], LoadercontrollerService);



/***/ }),

/***/ 88431:
/*!*******************************************************************!*\
  !*** ./src/app/reports/inboundregister/inboundregister.page.scss ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.tablebg {\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImluYm91bmRyZWdpc3Rlci5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBSUE7RUFDSSw2QkFBQTtFQUNBLFdBQUE7QUFISjs7QUFLQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUZKOztBQUlBO0VBQ0ksWUFBQTtBQURKOztBQUlBO0VBQ0kscUJBQUE7QUFESjs7QUFHQTtFQUNJLG1CQUFBO0FBQUo7O0FBRUE7RUFFSSxpQkFBQTtBQUFKIiwiZmlsZSI6ImluYm91bmRyZWdpc3Rlci5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIucGFkZGluZ3tcbiAgICAvLyBwYWRkaW5nOiAxNXB4O1xuICAgIC8vIHRleHQtYWxpZ246IHJpZ2h0O1xufVxuLmlucHV0YWxpZ257XG4gICAgd2lkdGg6IC13ZWJraXQtZmlsbC1hdmFpbGFibGU7XG4gICAgbWFyZ2luOiAxcHg7XG59XG4uYWxpZ25tZW50e1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xuICAgIG1hcmdpbjogNXB4O1xufVxuLmlvbmJ0bjF7XG4gICAgZmxvYXQ6IHJpZ2h0O1xufVxuXG4uY29udGVudGJne1xuICAgIC0tYmFja2dyb3VuZDogc2t5Ymx1ZTtcbn1cbi5mb290ZXJiZ3tcbiAgICBiYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLnRhYmxlYmd7XG4gICAgLy8gYmFja2dyb3VuZDogbGlnaHR5ZWxsb3c7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHg7XG59Il19 */");

/***/ }),

/***/ 80654:
/*!*********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/reports/inboundregister/inboundregister.page.html ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Inbound Register</ion-title>\n  </ion-toolbar>\n  <form [formGroup]=\"newSL\">\n    <ion-row>\n      <ion-col size=\"2.5\" class=\"padding\">From:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MM-DD\" formControlName=\"fromDate\" placeholder=\"Select Date\"></ion-datetime>  \n      </ion-col>\n      <ion-col size=\"1.5\"  class=\"padding\" style=\"padding: 15px 0px;\">To:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MM-DD\"  formControlName=\"toDate\" placeholder=\"Select Date\"></ion-datetime>  \n      </ion-col>\n    </ion-row>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.fromDate.errors?.required\">\n      Please select from date.\n    </div>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.toDate.errors?.required\">\n      Please select to date.\n    </div>\n    \n    <ion-row>\n      <ion-col offset=\"4\">\n        <p class=\"alignment\" style=\"text-align: right;padding-left: 8px;\">Source:</p>\n      </ion-col>\n      <ion-col >\n         <ion-select class=\"width100 ionselectborder\" formControlName=\"source\"   placeholder=\"choose\"> \n          <ion-select-option value=\"Device\">Device</ion-select-option>\n          <ion-select-option value=\"Server\">Server</ion-select-option>\n        </ion-select>\n      </ion-col>\n    </ion-row>\n   </form>\n</ion-header>\n\n<ion-content>\n   <div  *ngIf=\"this.show\">\n     <div class=\"tablebg\">\n    <div *ngIf=\"this.show\">\n      <ion-row class=\"ionrowborder1 width100\"> \n        <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n        <ion-col size=\"4\" class=\"ioncolborderleft\">OuterId</ion-col>\n        <ion-col size=\"6\">ProductName</ion-col>\n      </ion-row>\n    </div>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.inbounddata1;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"4\" class=\"ioncolborderleft\">{{data.OuterId}}</ion-col>\n      <ion-col size=\"6\">{{data.ProductName}}</ion-col>\n    </ion-row>\n  </div>\n  </div>\n\n\n \n  \n\n  \n  \n  </ion-content>\n  <ion-footer>\n    <ion-row>\n      <!-- <ion-col size=\"4\" class=\"padding\">Total Pallets:</ion-col>\n      <ion-col size=\"2\">\n        <input  type=\"text\"  value=\"0\" class=\"inputalign\">\n      </ion-col> -->\n      <ion-col size=\"8\">\n        <p>Total Cases: {{this.length}}</p></ion-col>\n      <!-- <ion-col size=\"2\">\n        <input  type=\"text\"  value=\"{{this.length}}\" class=\"inputalign\">\n      </ion-col> -->\n    </ion-row>\n    <div class=\"btn-group\" style=\"padding-right: 7px;\">\n      <ion-button class=\"iongreenbutton\" (click)=\"btnDisplay()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n      <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n  </ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_reports_inboundregister_inboundregister_module_ts.js.map