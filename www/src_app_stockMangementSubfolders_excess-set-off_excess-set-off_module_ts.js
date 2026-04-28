(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_excess-set-off_excess-set-off_module_ts"],{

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

/***/ 63266:
/*!******************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-set-off/excess-set-off-routing.module.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessSetOffPageRoutingModule": () => (/* binding */ ExcessSetOffPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _excess_set_off_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./excess-set-off.page */ 66606);




const routes = [
    {
        path: '',
        component: _excess_set_off_page__WEBPACK_IMPORTED_MODULE_0__.ExcessSetOffPage
    }
];
let ExcessSetOffPageRoutingModule = class ExcessSetOffPageRoutingModule {
};
ExcessSetOffPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ExcessSetOffPageRoutingModule);



/***/ }),

/***/ 62049:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-set-off/excess-set-off.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessSetOffPageModule": () => (/* binding */ ExcessSetOffPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _excess_set_off_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./excess-set-off-routing.module */ 63266);
/* harmony import */ var _excess_set_off_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./excess-set-off.page */ 66606);







let ExcessSetOffPageModule = class ExcessSetOffPageModule {
};
ExcessSetOffPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _excess_set_off_routing_module__WEBPACK_IMPORTED_MODULE_0__.ExcessSetOffPageRoutingModule
        ],
        declarations: [_excess_set_off_page__WEBPACK_IMPORTED_MODULE_1__.ExcessSetOffPage]
    })
], ExcessSetOffPageModule);



/***/ }),

/***/ 66606:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-set-off/excess-set-off.page.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessSetOffPage": () => (/* binding */ ExcessSetOffPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_excess_set_off_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./excess-set-off.page.html */ 79575);
/* harmony import */ var _excess_set_off_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./excess-set-off.page.scss */ 23255);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let ExcessSetOffPage = class ExcessSetOffPage {
    constructor(router, sqlservice, api, loaderservice, network) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.api = api;
        this.loaderservice = loaderservice;
        this.network = network;
        this.sapiddata = '';
        this.STNno = '';
        this.PalletMain = [];
        this.show = false;
        this.length = 0;
        this.MainMaindata = [];
        this.finaldataoflocal = [];
        this.checkdetails = [];
    }
    ngOnInit() {
    }
    btnExt() {
        this.router.navigate(['/stock-management']);
    }
    btnClick() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            this.loaderservice.present();
            if (this.STNno == '') {
                this.loaderservice.dismiss();
                alert("Please Enter STNNumber.");
            }
            else {
                if (this.network.type != "none" && this.NetworkMode == "online") {
                    for (let i = 0; i < this.data.length; i++) {
                        yield this.btnUploadserver(this.data[i]);
                        if ((i + 1) == this.data.length) {
                            this.loaderservice.dismiss();
                            this.checksapiddata(this.sapiddata);
                        }
                    }
                }
                else {
                    for (let i = 0; i < this.data.length; i++) {
                        yield this.btnUpload(this.data[i]);
                        if ((i + 1) == this.data.length) {
                            this.loaderservice.dismiss();
                            this.checksapiddata(this.sapiddata);
                        }
                    }
                }
            }
        });
    }
    checksapiddata(sapid) {
        console.log(sapid);
        this.loaderservice.present();
        if (this.network.type != "none" || this.NetworkMode == "online") {
            this.api.getexcesssetoff({
                SapId: sapid,
                WareHouseId: this.warehousedetails.Wid
            }).subscribe((res) => {
                console.log(res);
                if (res.message == "no data exist with this SapId And WareHouseId in OutBound") {
                    this.loaderservice.dismiss();
                    alert("No Data Exist.");
                    this.length = 0;
                }
                else {
                    this.data = res.Data;
                    console.log(this.data.length);
                    if (this.data.length == 0) {
                        this.loaderservice.dismiss();
                        this.length = 0;
                    }
                    else {
                        this.loaderservice.dismiss();
                        this.show = true;
                        this.length = this.data.length;
                        console.log(this.length, "bhavani");
                    }
                }
            });
        }
        else {
            debugger;
            this.sqlservice.outBoundcheckingexcess(sapid, this.warehousedetails.Wid).then((res) => {
                if (res.rows.length == "0") {
                    // this.onlinedatachecking(sapid); 
                    alert("No Data Exist.");
                    this.length = 0;
                }
                else {
                    let header = res.rows.item(0).Header;
                    console.log(header);
                    this.sqlservice.outBoundcheckingexcessheader(header).then((res1) => {
                        if (res1.rows.length == "0") {
                        }
                        else {
                            debugger;
                            for (let i = 0; i < res1.rows.length; i++) {
                                console.log(res1.rows.item(i));
                                debugger;
                                this.sqlservice.palletmainexcesschecking(res1.rows.item(i).OuterId).then((res2) => {
                                    console.log(res2.rows.length);
                                    debugger;
                                    if (res2.rows.length == "0") {
                                        debugger;
                                        this.sqlservice.palletdetailsexcesschecking(res1.rows.item(i).OuterId).then((res3) => {
                                            console.log(res3.rows.length);
                                            if (res3.rows.length == "0") {
                                                debugger;
                                                this.sqlservice.inboundmainexcesschecking(res1.rows.item(i).OuterId).then((res4) => {
                                                    console.log(res4.rows.length);
                                                    if (res4.rows.length == "0") {
                                                        debugger;
                                                        this.sqlservice.inbounddetailsexcesschecking(res1.rows.item(i).OuterId).then((res5) => {
                                                            console.log(res5.rows.length);
                                                            if (res5.rows.length == "0") {
                                                            }
                                                            else {
                                                                let tablename = "tblInBoundDetail";
                                                                this.sqlservice.getPalletDetailsheader(res5.rows.item(i).Header).then((resinbound) => {
                                                                    this.PalletMain = [];
                                                                    this.MainMaindata = [];
                                                                    for (let k = 0; k < resinbound.rows.length; k++) {
                                                                        this.MainMaindata.push(resinbound.rows.item(k));
                                                                        if ((k + 1) == resinbound.rows.length) {
                                                                            for (let j = 0; j < res5.rows.length; j++) {
                                                                                console.log(res5.rows.item(j));
                                                                                debugger;
                                                                                this.PalletMain.push(res5.rows.item(j));
                                                                                console.log(this.PalletMain);
                                                                                if ((j + 1) == res5.rows.length) {
                                                                                    let datafinal = {
                                                                                        Main: this.MainMaindata,
                                                                                        DetailsData: this.PalletMain,
                                                                                        TableName: tablename
                                                                                    };
                                                                                    this.finaldataoflocal.push(datafinal);
                                                                                    console.log("this.finaldataoflocal", this.finaldataoflocal);
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                });
                                                            }
                                                        });
                                                    }
                                                    else {
                                                        let tablename = "tblInBoundMain";
                                                        this.sqlservice.GetDataInboundMain(res1.rows.item(i).OuterId).then((resinbound) => {
                                                            this.PalletMain = [];
                                                            this.MainMaindata = [];
                                                            for (let k = 0; k < resinbound.rows.length; k++) {
                                                                this.MainMaindata.push(resinbound.rows.item(k));
                                                                if ((k + 1) == resinbound.rows.length) {
                                                                    for (let j = 0; j < res4.rows.length; j++) {
                                                                        console.log(res4.rows.item(j));
                                                                        debugger;
                                                                        console.log({ TableName: tablename, Maindata: res4.rows.item(j) });
                                                                        this.PalletMain.push(res4.rows.item(j));
                                                                        console.log(this.PalletMain);
                                                                        if ((j + 1) == res4.rows.length) {
                                                                            let datafinal = {
                                                                                Main: this.MainMaindata,
                                                                                DetailsData: this.PalletMain,
                                                                                TableName: tablename
                                                                            };
                                                                            this.finaldataoflocal.push(datafinal);
                                                                            console.log("this.finaldataoflocal", this.finaldataoflocal);
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        });
                                                    }
                                                });
                                            }
                                            else {
                                                let tablename = "tblPalletDetails";
                                                this.sqlservice.getPalletDetailsheader(res3.rows.item(i).Header).then((resinbound) => {
                                                    this.PalletMain = [];
                                                    this.MainMaindata = [];
                                                    for (let k = 0; k < resinbound.rows.length; k++) {
                                                        this.MainMaindata.push(resinbound.rows.item(k));
                                                        if ((k + 1) == resinbound.rows.length) {
                                                            for (let j = 0; j < res3.rows.length; j++) {
                                                                console.log(res3.rows.item(j));
                                                                debugger;
                                                                this.PalletMain.push(res3.rows.item(j));
                                                                console.log(this.PalletMain);
                                                                if ((j + 1) == res3.rows.length) {
                                                                    let datafinal = {
                                                                        Main: this.MainMaindata,
                                                                        DetailsData: this.PalletMain,
                                                                        TableName: tablename
                                                                    };
                                                                    this.finaldataoflocal.push(datafinal);
                                                                    console.log("this.finaldataoflocal", this.finaldataoflocal);
                                                                }
                                                            }
                                                        }
                                                    }
                                                });
                                            }
                                        });
                                    }
                                    else {
                                        let tablename = "tblPalletMain";
                                        this.sqlservice.gettblPalletMain(res1.rows.item(i).OuterId).then((resinbound) => {
                                            this.PalletMain = [];
                                            this.MainMaindata = [];
                                            for (let k = 0; k < resinbound.rows.length; k++) {
                                                this.MainMaindata.push(resinbound.rows.item(k));
                                                if ((k + 1) == resinbound.rows.length) {
                                                    for (let j = 0; j < res2.rows.length; j++) {
                                                        console.log(res2.rows.item(j));
                                                        debugger;
                                                        this.PalletMain.push(res2.rows.item(j));
                                                        console.log(this.PalletMain);
                                                        if ((j + 1) == res2.rows.length) {
                                                            let datafinal = {
                                                                Main: this.MainMaindata,
                                                                DetailsData: this.PalletMain,
                                                                TableName: tablename
                                                            };
                                                            this.finaldataoflocal.push(datafinal);
                                                            console.log("this.finaldataoflocal", this.finaldataoflocal);
                                                        }
                                                    }
                                                }
                                            }
                                        });
                                    }
                                });
                                if ((i + 1) == res1.rows.length) {
                                    this.data = this.finaldataoflocal;
                                    this.length = this.data.length;
                                    this.show = true;
                                }
                            }
                        }
                    });
                }
            });
        }
    }
    btnUpload(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            console.log(data);
            if ((yield data.TableName) == "tblPalletDetails") {
                this.sqlservice.updatepalletrtypeandstnnumber(this.STNno, data.Main[0].Header).then((res) => {
                    this.sqlservice.updatePalletrtypeand4(data.Main[0].Header).then((res1) => {
                    });
                });
            }
            else if ((yield data.TableName) == "tblPalletMain") {
                this.sqlservice.updatepalletrtypeandstnnumber(this.STNno, data.Main[0].Header).then((res) => {
                    this.sqlservice.updatePalletrtypeand4(data.Main[0].Header).then((res1) => {
                    });
                });
            }
            else if ((yield data.TableName) == "tblInBoundMain") {
                this.sqlservice.updateinboundrtypeandstnnumber(this.STNno, data.Main[0].Header).then((res) => {
                    this.sqlservice.updateinboundrtypeand4(data.Main[0].Header).then((res1) => {
                    });
                });
            }
            else if ((yield data.TableName) == "tblInBoundDetail") {
                this.sqlservice.updateinboundrtypeandstnnumber(this.STNno, data.Main[0].Header).then((res) => {
                    this.sqlservice.updateinboundrtypeand4(data.Main[0].Header).then((res1) => {
                    });
                });
            }
        });
    }
    btnUploadserver(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            let values = {
                Header: data.Main[0].Header,
                STNNumber: this.STNno
            };
            console.log(values, data.TableName);
            if ((yield data.TableName) == "tblPalletDetails") {
                this.api.updatepalletstnnumber({
                    Header: data.Main[0].Header,
                    STNNumber: this.STNno
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else if ((yield data.TableName) == "tblPalletMain") {
                this.api.updatepalletstnnumber({
                    Header: data.Main[0].Header,
                    STNNumber: this.STNno
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else if ((yield data.TableName) == "tblInBoundDetail") {
                this.api.updateinboundstnnumber({
                    Header: data.Main[0].Header,
                    STNNumber: this.STNno
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else if ((yield data.TableName) == "tblInBoundMain") {
                this.api.updateinboundstnnumber({
                    Header: data.Main[0].Header,
                    STNNumber: this.STNno
                }).subscribe((res) => {
                    console.log(res);
                });
            }
        });
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        // this.NetworkMode=="offline";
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
                    }
                }
            }
        });
    }
    btnNew() {
        this.data = [];
        this.length = 0;
    }
};
ExcessSetOffPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network }
];
ExcessSetOffPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-excess-set-off',
        template: _raw_loader_excess_set_off_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_excess_set_off_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ExcessSetOffPage);



/***/ }),

/***/ 23255:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-set-off/excess-set-off.page.scss ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".contentbg {\n  --background: #add8e6bd;\n}\n\n.tablebg {\n  background: #add8e6bd;\n  border: solid 1px;\n  height: 75vh !important;\n}\n\n.footerbg {\n  background: #ffb6c15e;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImV4Y2Vzcy1zZXQtb2ZmLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHVCQUFBO0FBQ0o7O0FBQ0E7RUFDSSxxQkFBQTtFQUNBLGlCQUFBO0VBQ0EsdUJBQUE7QUFFSjs7QUFBQTtFQUNJLHFCQUFBO0FBR0oiLCJmaWxlIjoiZXhjZXNzLXNldC1vZmYucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbnRlbnRiZ3tcbiAgICAtLWJhY2tncm91bmQ6ICNhZGQ4ZTZiZDtcbn1cbi50YWJsZWJne1xuICAgIGJhY2tncm91bmQ6ICNhZGQ4ZTZiZDtcbiAgICBib3JkZXI6IHNvbGlkIDFweDtcbiAgICBoZWlnaHQ6IDc1dmghaW1wb3J0YW50O1xufVxuLmZvb3RlcmJne1xuICAgIGJhY2tncm91bmQ6ICNmZmI2YzE1ZTtcbn0iXX0= */");

/***/ }),

/***/ 79575:
/*!************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/excess-set-off/excess-set-off.page.html ***!
  \************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Excess stock-set off</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <ion-col size=\"4\"><p style=\"text-align: center;\">SAP</p></ion-col>\n    <ion-col size=\"8\">\n      <ion-input  class=\"ionselectborder bgcolor\" [(ngModel)]=\"this.sapiddata\" (keyup.enter)=\"checksapiddata(this.sapiddata)\"  type=\"text\" style=\"background: white;\">\n     </ion-input>   \n    </ion-col>\n  </ion-row>\n  <div style=\"border:solid 1px\">\n    <ion-row class=\"ionrowborder1 width100\" *ngIf=\"this.show\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n      <ion-col size=\"10\">OuterId</ion-col>    \n    </ion-row>\n    <div  >\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data1 of this.data;let i=index;\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\" *ngIf=\" data1.Main[0].PalletId\">{{data1.Main[0].PalletId}}</ion-col>\n      <ion-col size=\"10\" *ngIf=\"data1.Main[0].OuterId\">{{data1.Main[0].OuterId}}</ion-col>\n   \n    </ion-row>\n    \n  </div>\n  </div>\n  \n</ion-content>\n<ion-footer>\n  <ion-row>\n    <ion-col size=\"4\">\n      <p>STN Number:</p>\n    </ion-col>\n    <ion-col size=\"8\">\n      <ion-input  class=\"ionselectborder bgcolor\" [(ngModel)]=\"this.STNno\"  type=\"text\" style=\"background: white;\">\n      </ion-input>   \n    </ion-col>\n  </ion-row>\n  <ion-row>\n    <ion-col size=\"12\">\n      <p style=\"text-align: left;\">Total Ids: {{this.length}}</p>\n    </ion-col>\n    <!-- <ion-col size=\"2\">\n      <p>{{this.length}}</p>\n    </ion-col> -->\n  </ion-row>\n  <div class=\"btn-group\" style=\"float: left;\">\n    <!-- <ion-button (click)=\"btnNew()\">\n      <ion-icon name=\"pencil-outline\"></ion-icon>\n\n    </ion-button> -->\n    <ion-button class=\"ionbtn1 iongreenbutton\" (click)=\"btnClick()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExt()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div> \n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_excess-set-off_excess-set-off_module_ts.js.map