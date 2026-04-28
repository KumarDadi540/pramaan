(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_palletbreakage_palletbreakage_module_ts"],{

/***/ 66226:
/*!*****************************************************************!*\
  !*** ./src/app/palletbreakage/palletbreakage-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletbreakagePageRoutingModule": () => (/* binding */ PalletbreakagePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _palletbreakage_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./palletbreakage.page */ 64643);




const routes = [
    {
        path: '',
        component: _palletbreakage_page__WEBPACK_IMPORTED_MODULE_0__.PalletbreakagePage
    }
];
let PalletbreakagePageRoutingModule = class PalletbreakagePageRoutingModule {
};
PalletbreakagePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PalletbreakagePageRoutingModule);



/***/ }),

/***/ 4838:
/*!*********************************************************!*\
  !*** ./src/app/palletbreakage/palletbreakage.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletbreakagePageModule": () => (/* binding */ PalletbreakagePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _palletbreakage_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./palletbreakage-routing.module */ 66226);
/* harmony import */ var _palletbreakage_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./palletbreakage.page */ 64643);







let PalletbreakagePageModule = class PalletbreakagePageModule {
};
PalletbreakagePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _palletbreakage_routing_module__WEBPACK_IMPORTED_MODULE_0__.PalletbreakagePageRoutingModule
        ],
        declarations: [_palletbreakage_page__WEBPACK_IMPORTED_MODULE_1__.PalletbreakagePage]
    })
], PalletbreakagePageModule);



/***/ }),

/***/ 64643:
/*!*******************************************************!*\
  !*** ./src/app/palletbreakage/palletbreakage.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletbreakagePage": () => (/* binding */ PalletbreakagePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_palletbreakage_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./palletbreakage.page.html */ 24371);
/* harmony import */ var _palletbreakage_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./palletbreakage.page.scss */ 89222);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/sql.service */ 24210);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/loadercontroller.service */ 27359);










let PalletbreakagePage = class PalletbreakagePage {
    constructor(router, sqlservice, Network, api, loaderservice, alertController) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.Network = Network;
        this.api = api;
        this.loaderservice = loaderservice;
        this.alertController = alertController;
        this.palletid = '';
        this.palletdetailsdata = [];
        this.totalcases = 0;
        this.palletdetailsdataserver = [];
        this.checkdetails = [];
    }
    ngOnInit() {
    }
    btnNew() {
        this.palletdetailsdata = [];
        this.palletdata = [];
        this.palletid = '';
        this.totalcases = 0;
    }
    Breakpallet1(data) {
        console.log(data);
        this.loaderservice.present();
        if (data != "") {
            if (this.Network.type != "none" && this.NetworkMode == "online") {
                this.api.deletepalletbreakagedata({
                    Header: this.Header
                }).subscribe((res) => {
                    console.log(res);
                    let data1 = data;
                    if (res.message == "No data exist with this Header in pallet") {
                        this.loaderservice.dismiss();
                        alert("No data exist with this Header in pallet");
                    }
                    else {
                        this.sqlservice.deletePalletDetailsData(this.Header).then((res) => {
                            this.sqlservice.deletePalletMainData(this.Header).then((res1) => {
                            });
                        });
                        for (let i = 0; i < data1.length; i++) {
                            let palletid = this.main;
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            this.createdon = date + ' ' + time;
                            this.sqlservice.InserttblBreakages1(palletid, this.createdon, data1[i].OuterId).then((res3) => {
                            });
                            if ((i + 1) == data1.length) {
                                this.loaderservice.dismiss();
                                alert("Success...");
                                this.ionViewWillEnter();
                                this.show = false;
                            }
                        }
                    }
                });
            }
            else {
                this.sqlservice.deletePalletDetailsData(this.Header).then((res) => {
                    this.sqlservice.deletePalletMainData(this.Header).then((res1) => {
                        for (let i = 0; i < data.length; i++) {
                            let palletid = data[i].PalletId;
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            this.createdon = date + ' ' + time;
                            this.sqlservice.InserttblBreakages1(palletid, this.createdon, data[i].OuterId).then((res3) => {
                            });
                            if ((i + 1) == data.length) {
                                this.loaderservice.dismiss();
                                alert("Success..");
                                this.ionViewWillEnter();
                                this.show = false;
                            }
                        }
                    });
                });
            }
        }
    }
    Breakpallet(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.palletdata);
            if (this.palletdata.length != 0) {
                const alert = yield this.alertController.create({
                    header: 'PalletId.',
                    message: 'Are You Want To Break Child Count?',
                    buttons: [{
                            text: 'No'
                        }, {
                            text: 'Yes',
                            handler: () => {
                                this.Breakpallet1(data);
                            }
                        }]
                });
                yield alert.present();
            }
            else {
                alert("Please Enter Data.");
            }
        });
    }
    btnExt() {
        this.router.navigate(["/dashboard"]);
    }
    Checkpallet(ev) {
        this.loaderservice.present();
        console.log(ev);
        if (ev == "") {
            this.loaderservice.dismiss();
            alert("Please Enter Data.");
        }
        else {
            if (this.Network.type != "none" && this.NetworkMode == 'online') {
                this.api.getpalletbreakagedata({
                    PalletId: ev,
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res) => {
                    console.log(res, "res");
                    this.serverpalletdata = res.Data[0].Details;
                    this.main = res.Data[0].Main[0].PalletId;
                    this.Header = res.Data[0].Details[0].Header;
                    this.palletdetailsdataserver = [];
                    for (let i = 0; i < this.serverpalletdata.length; i++) {
                        this.palletdetailsdataserver.push(this.serverpalletdata[i]);
                        if ((i + 1) == this.serverpalletdata.length) {
                            this.show = true;
                            this.palletdata = this.palletdetailsdataserver;
                            this.totalcases = this.palletdata.length;
                            this.loaderservice.dismiss();
                        }
                    }
                });
            }
            else {
                this.sqlservice.getdatafromtablpalletanddetails1(ev, this.warehousedetails.Wid).then((res) => {
                    if (res.rows.length == "0") {
                        this.loaderservice.dismiss();
                        alert("No Information Found.");
                    }
                    else {
                        this.Header = res.rows.item(0).Header;
                        this.palletdetailsdata = [];
                        for (let i = 0; i < res.rows.length; i++) {
                            this.palletdetailsdata.push(res.rows.item(i));
                            if ((i + 1) == res.rows.length) {
                                this.show = true;
                                this.palletdata = this.palletdetailsdata;
                                console.log(this.palletdata, "this.palletdata");
                                this.totalcases = this.palletdata.length;
                                this.loaderservice.dismiss();
                            }
                        }
                    }
                });
            }
        }
    }
    ionViewWillEnter() {
        this.palletdetailsdata = [];
        this.palletdata = [];
        this.palletid = '';
        this.totalcases = 0;
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res) => {
            console.log(res.rows.length);
            if (res.rows.length == "0") {
                this.checkdetails = [];
            }
            else {
                this.checkdetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.checkdetails.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.detailscodeprefix = this.checkdetails[0];
                        let e = this.detailscodeprefix;
                        this.NetworkMode = e.NetworkMode;
                        // this.NetworkMode="online"; 
                    }
                }
            }
        });
    }
};
PalletbreakagePage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController }
];
PalletbreakagePage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-palletbreakage',
        template: _raw_loader_palletbreakage_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_palletbreakage_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], PalletbreakagePage);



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

/***/ 89222:
/*!*********************************************************!*\
  !*** ./src/app/palletbreakage/palletbreakage.page.scss ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".padding {\n  padding: 15px;\n  text-align: right;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.tablebg {\n  background: lightyellow;\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBhbGxldGJyZWFrYWdlLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGFBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksNkJBQUE7RUFDQSxXQUFBO0FBRUo7O0FBQUE7RUFDSSxpQkFBQTtFQUNBLFdBQUE7QUFHSjs7QUFEQTtFQUNJLFlBQUE7QUFJSjs7QUFEQTtFQUNJLHFCQUFBO0FBSUo7O0FBRkE7RUFDSSxtQkFBQTtBQUtKOztBQUhBO0VBQ0ksdUJBQUE7RUFDQSxpQkFBQTtBQU1KIiwiZmlsZSI6InBhbGxldGJyZWFrYWdlLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5wYWRkaW5ne1xuICAgIHBhZGRpbmc6IDE1cHg7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG59XG4uaW5wdXRhbGlnbntcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbiAgICBtYXJnaW46IDFweDtcbn1cbi5hbGlnbm1lbnR7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgbWFyZ2luOiA1cHg7XG59XG4uaW9uYnRuMXtcbiAgICBmbG9hdDogcmlnaHQ7XG59XG5cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmZvb3RlcmJne1xuICAgIGJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4udGFibGViZ3tcbiAgICBiYWNrZ3JvdW5kOiBsaWdodHllbGxvdztcbiAgICBib3JkZXI6IHNvbGlkIDFweDtcbn0iXX0= */");

/***/ }),

/***/ 24371:
/*!***********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/palletbreakage/palletbreakage.page.html ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Pallet Breakage</ion-title>\n  </ion-toolbar> \n  <ion-row>\n    <!-- <ion-col size=\"3\">\n      <p> Pallet Id:</p>\n    </ion-col> -->\n    <ion-col size=\"12\"><ion-input PlaceHolder=\"Enter Pallet Id:\" style=\"border: 1px solid;\" type=\"text\" [(ngModel)]=\"this.palletid\"  (keyup.enter)=\"Checkpallet(this.palletid)\"></ion-input></ion-col>\n  <!-- <ion-col size=\"2\">\n    <p><ion-icon (click)=\"Checkpallet(this.palletid)\" name=\"arrow-forward-outline\"></ion-icon></p>\n  </ion-col> -->\n  </ion-row>\n</ion-header>\n<ion-content> \n  <div  *ngIf=\"this.show\">\n    <div class=\"tablebg\">\n  <ion-row *ngIf=\"this.show\" class=\"ionrowborder1 width100\">\n    <ion-col  class=\"ioncolborderleft\">S.No</ion-col>\n    <ion-col>OuterId</ion-col> \n  </ion-row>\n  <ion-row  class=\"ionrowborder1 width100\" *ngFor=\"let data of this.palletdata;let i=index;\">\n    <ion-col class=\"ioncolborderleft\">{{i+1}}</ion-col>\n    <ion-col>{{data.OuterId}}</ion-col>\n  </ion-row>\n</div>\n</div>\n</ion-content>\n<ion-footer>\n  <ion-row>\n    <ion-col size=\"8\">\n     <p>Total Cases: {{this.totalcases}}</p>\n     </ion-col>\n    <!-- <ion-col size=\"2\">\n      <input  type=\"text\"  value=\"{{this.totalcases}}\" class=\"inputalign\">\n    </ion-col> -->\n  </ion-row>\n  <div class=\"btn-group\" style=\"float: left;\">\n    <!-- <ion-button (click)=\"btnNew()\">\n      <ion-icon name=\"pencil-outline\"></ion-icon>\n\n    </ion-button> -->\n    <ion-button class=\"iongreenbutton\" (click)=\"Breakpallet(this.palletdata)\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n<!-- Break Pallet -->\n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExt()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div> \n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_palletbreakage_palletbreakage_module_ts.js.map