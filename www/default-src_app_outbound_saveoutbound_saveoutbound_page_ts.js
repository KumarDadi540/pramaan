(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_outbound_saveoutbound_saveoutbound_page_ts"],{

/***/ 15589:
/*!************************************************************!*\
  !*** ./src/app/outbound/saveoutbound/saveoutbound.page.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveoutboundPage": () => (/* binding */ SaveoutboundPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_saveoutbound_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./saveoutbound.page.html */ 25781);
/* harmony import */ var _saveoutbound_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./saveoutbound.page.scss */ 18889);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let SaveoutboundPage = class SaveoutboundPage {
    constructor(modal, sqlservice, api, loadingservice, network) {
        this.modal = modal;
        this.sqlservice = sqlservice;
        this.api = api;
        this.loadingservice = loadingservice;
        this.network = network;
        this.checkdetails = [];
        this.value1 = [];
        this.header = "";
    }
    ngOnInit() {
    }
    btnYes() {
        this.loadingservice.present();
        if (this.network.type != "none" && this.NetworkMode == "online") {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            let sapid = this.sapid;
            var today = new Date();
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            let data = {
                Header: this.header,
                SapId: sapid,
                PickDateTime: this.createdon,
                TotalPallets: this.palletcount,
                TotalPackets: this.casecount,
                TotalItems: this.length,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation,
                OuterDetail: this.value1
            };
            this.api.saveoutbound(data).subscribe((res) => {
                if (res.status == "success") {
                    this.loadingservice.dismiss();
                    alert("Data submitted.");
                }
                let IsUpdated = 1;
                let sapid = this.sapid;
                var today = new Date();
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                console.log(date + ' ' + time);
                this.createdon = date + ' ' + time;
                let data = {
                    Header: this.header,
                    SapId: sapid,
                    PickText: this.createdon,
                    TotalPallets: this.palletcount,
                    TotalPackets: this.casecount,
                    TotalItems: this.length,
                    IsUpdated: IsUpdated,
                    UserName: this.userlogindetails.UserName,
                    WareHouseId: this.warehousedetails.Wid,
                    StoreLocation: this.warehousedetails.StoreLocation
                };
                console.log(data, "finaldata");
                this.sqlservice.inserttblOutBoundMain(data).then((res) => {
                    for (let i = 0; i < this.value1.length; i++) {
                        console.log(this.header, this.value1[i], (i + 1));
                        this.sqlservice.inserttblOutboundDetail(this.header, this.value1[i].OuterId, this.value1[i].OuterIdType, (i + 1)).then((res) => {
                        }).catch((err) => {
                            console.log(err);
                        });
                        if (this.value1.length == (i + 1)) {
                            this.loadingservice.dismiss();
                            this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                            localStorage.removeItem("outbounddatasavedlocal");
                            this.modal.dismiss({
                                'dismissed': true,
                                componentProps: { openaddbtn: "true" },
                            });
                        }
                    }
                });
            }, err => {
                this.loadingservice.dismiss();
                alert("Please Try Again.");
            });
        }
        else {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            let IsUpdated = 0;
            let sapid = this.sapid;
            var today = new Date();
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            let data = {
                Header: this.header,
                SapId: sapid,
                PickText: this.createdon,
                TotalPallets: this.palletcount,
                TotalPackets: this.casecount,
                TotalItems: this.length,
                IsUpdated: IsUpdated,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation
            };
            this.sqlservice.inserttblOutBoundMain(data).then((res) => {
                // let header=res.insertId;
                for (let i = 0; i < this.value1.length; i++) {
                    console.log(this.value1[i], (i + 1));
                    this.sqlservice.inserttblOutboundDetail(this.header, this.value1[i].OuterId, this.value1[i].OuterIdType, (i + 1)).then((res) => {
                    }).catch((err) => {
                        console.log(err);
                    });
                    if (this.value1.length == (i + 1)) {
                        this.loadingservice.dismiss();
                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                        localStorage.removeItem("outbounddatasavedlocal");
                        localStorage.removeItem("headertabledata");
                        this.modal.dismiss({
                            'dismissed': true,
                            componentProps: { openaddbtn: "true" },
                        });
                    }
                }
            });
        }
    }
    btnNo() {
        this.modal.dismiss({
            'dismissed': true
        });
    }
    ionViewWillEnter() {
        this.Outbounddata = JSON.parse(this.value);
        this.length = this.Outbounddata.length;
        let type = 0;
        for (let i = 0; i < this.length; i++) {
            if (this.Outbounddata[i].type == 'pallet') {
                type = 0;
            }
            else if (this.Outbounddata[i].type == 'case') {
                type = 1;
            }
            this.value1.push({ OuterId: this.Outbounddata[i].OutboundId, OuterIdType: type });
            // commented 6th dec
            // this.value1.push({OuterId:this.Outbounddata[i].OutboundId,OuterIdType:this.Outbounddata[i].type});
            console.log(this.value1);
        }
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
                    }
                }
            }
        });
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
            this.header = this.HeaderPrefix + this.Header;
        });
    }
};
SaveoutboundPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network }
];
SaveoutboundPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    sapid: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    casecount: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    palletcount: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }]
};
SaveoutboundPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-saveoutbound',
        template: _raw_loader_saveoutbound_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_saveoutbound_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], SaveoutboundPage);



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

/***/ 18889:
/*!**************************************************************!*\
  !*** ./src/app/outbound/saveoutbound/saveoutbound.page.scss ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzYXZlb3V0Ym91bmQucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 25781:
/*!****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/outbound/saveoutbound/saveoutbound.page.html ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Outbound</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <!-- <ion-col size=\"3\"></ion-col> -->\n    <ion-col><h3 style=\"text-align: center;font-weight:bold;\">Save?</h3></ion-col>\n  </ion-row>\n \n <p style=\"text-align: center;\">\n   <ion-button  (keyup.enter)=\"btnYes()\"  class=\"btnText iongreenbutton\" (click)=\"btnYes()\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n   </ion-button>\n   <ion-button  class=\"btnText ionredbutton\" (click)=\"btnNo()\">\n    <ion-icon name=\"close-outline\"></ion-icon>\n\n   </ion-button>\n </p>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=default-src_app_outbound_saveoutbound_saveoutbound_page_ts.js.map