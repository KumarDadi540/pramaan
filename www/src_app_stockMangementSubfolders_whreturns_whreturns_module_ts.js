(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_whreturns_whreturns_module_ts"],{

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

/***/ 45323:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/whreturns/whreturns-routing.module.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WhreturnsPageRoutingModule": () => (/* binding */ WhreturnsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _whreturns_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./whreturns.page */ 11191);




const routes = [
    {
        path: '',
        component: _whreturns_page__WEBPACK_IMPORTED_MODULE_0__.WhreturnsPage
    }
];
let WhreturnsPageRoutingModule = class WhreturnsPageRoutingModule {
};
WhreturnsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], WhreturnsPageRoutingModule);



/***/ }),

/***/ 32957:
/*!************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/whreturns/whreturns.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WhreturnsPageModule": () => (/* binding */ WhreturnsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _whreturns_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./whreturns-routing.module */ 45323);
/* harmony import */ var _whreturns_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./whreturns.page */ 11191);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ng2-search-filter */ 44981);








let WhreturnsPageModule = class WhreturnsPageModule {
};
WhreturnsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _whreturns_routing_module__WEBPACK_IMPORTED_MODULE_0__.WhreturnsPageRoutingModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__.Ng2SearchPipeModule
        ],
        declarations: [_whreturns_page__WEBPACK_IMPORTED_MODULE_1__.WhreturnsPage],
        schemas: [
            _angular_core__WEBPACK_IMPORTED_MODULE_4__.CUSTOM_ELEMENTS_SCHEMA,
            _angular_core__WEBPACK_IMPORTED_MODULE_4__.NO_ERRORS_SCHEMA
        ]
    })
], WhreturnsPageModule);



/***/ }),

/***/ 11191:
/*!**********************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/whreturns/whreturns.page.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WhreturnsPage": () => (/* binding */ WhreturnsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_whreturns_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./whreturns.page.html */ 95110);
/* harmony import */ var _whreturns_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./whreturns.page.scss */ 56658);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/sql.service */ 24210);








let WhreturnsPage = class WhreturnsPage {
    constructor(router, sqlservice, loaderservice, api) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.loaderservice = loaderservice;
        this.api = api;
        this.checked1 = false;
        this.checksapidinput = '';
        this.Data1 = [];
        this.value = [];
        this.STNnumber = '';
        this.datachange = [];
        this.length = 0;
        this.show = false;
        this.checked2 = false;
    }
    ngOnInit() {
    }
    btnNew() {
        this.OutBounddatadetails = [];
        this.STNnumber = '';
        this.checksapidinput = '';
        this.length = 0;
    }
    checkedalldata() {
        this.checked1 != this.checked1;
        this.checked2 = true;
        if (this.OutBounddatadetails != undefined) {
            for (let i = 0; i < this.OutBounddatadetails.length; i++) {
                this.OutBounddatadetails[i].selected = true;
                // this.datachange.push(this.OutBounddatadetails[i]);
                // if((i+1)==this.OutBounddatadetails.length){
                //   this.OutBounddatadetails=this.datachange;
                // }
            }
        }
    }
    checksapidnew() {
        this.loaderservice.present();
        if (this.checksapidinput != '') {
            this.api.checksapinreturns({
                SapId: this.checksapidinput
            }).subscribe((res1) => {
                console.log(res1);
                console.log(this.checksapidinput);
                if (res1.status == "success") {
                    this.api.WHreturns({
                        SapId: this.checksapidinput
                    }).subscribe((res) => {
                        console.log(res, "res");
                        this.Data = res.Data;
                        console.log(this.Data);
                        this.OutBounddata = this.Data[0].outbound;
                        for (let data of this.Data[0].outbound.OutBoundDetailsData) {
                            data["selected"] = false;
                        }
                        this.OutBounddatadetails = this.Data[0].outbound.OutBoundDetailsData;
                        this.length = this.OutBounddatadetails.length;
                        this.show = true;
                        console.log(this.OutBounddatadetails, " this.OutBounddatadetails");
                        this.Data1 = [];
                        for (let i = 0; i < this.Data.length; i++) {
                            console.log(this.Data[i].Main[0]);
                            this.Data1.push(this.Data[i].Main[0]);
                            if ((i + 1) == this.Data.length) {
                                this.loaderservice.dismiss();
                                this.Data2 = this.Data1;
                            }
                        }
                    });
                }
                else {
                    this.loaderservice.dismiss();
                    alert("This SAP Id already exists in tblReturnsMain .Please Enter Different SAPID.");
                    this.checksapidinput = '';
                }
            });
        }
        else {
            this.loaderservice.dismiss();
            alert("Please Enter SAP Id.");
        }
    }
    btnExt() {
        this.router.navigate(['/stock-management']);
    }
    btnClick() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            this.loaderservice.present();
            if (this.STNnumber != '') {
                const k = this.OutBounddatadetails.length;
                let ismatch = 0;
                for (let j = 0; j < k; j++) {
                    // let headernew= this.Header;
                    // headernew=headernew+j;
                    // console.log(headernew);
                    // this.header=this.HeaderPrefix+headernew;
                    this.header = this.Data[j].Main[0].Header;
                    console.log(this.header);
                    if (this.OutBounddatadetails[j].selected == true) {
                        console.log(this.OutBounddatadetails[j]);
                        console.log(this.OutBounddatadetails[j].OuterId);
                        yield this.btnUpload(this.Data[j], this.Data[j].TableName, this.header);
                        ismatch = 1;
                    }
                    if ((j + 1) == k) {
                        if (ismatch == 1) {
                            for (let y = 0; y < this.OutBounddatadetails.length; y++) {
                                if (this.OutBounddatadetails[y].selected == true) {
                                    this.value.push(this.OutBounddatadetails[y].OuterId);
                                }
                                if ((y + 1) == this.OutBounddatadetails.length) {
                                    this.value1 = this.value;
                                }
                            }
                            // this.sqlservice.updatecompanies(headernew+1,this.warehousedetails.Wid);
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            console.log(date + ' ' + time);
                            this.createdon = date + ' ' + time;
                            this.api.WHreturnsSave({ SapId: this.OutBounddata.OutBoundMainData.SapId,
                                ReturnDate: this.createdon,
                                SourceWHID: this.OutBounddata.OutBoundMainData.WareHouseID,
                                DestinationWHID: this.warehousedetails.Wid,
                                IsAccepted: "0",
                                AcceptedDate: this.createdon,
                                OuterId: this.value1
                            }).subscribe((res) => {
                                console.log(res);
                                this.OutBounddatadetails = [];
                                this.STNnumber = '';
                                this.checksapidinput = '';
                                this.length = 0;
                            });
                            this.loaderservice.dismiss();
                        }
                        else {
                            this.loaderservice.dismiss();
                            alert("Please select Data");
                        }
                    }
                }
            }
            else {
                this.loaderservice.dismiss();
                alert("Please Enter STN Number.");
            }
        });
    }
    btnUpload(Data, tablename, header) {
        if (tablename == "tblInBoundMain" || tablename == "tblInBoundDetail") {
            this.api.updatestnininbound({
                STNNumber: this.STNnumber,
                Header: header,
                IsReturned: '1'
            }).subscribe((res) => {
                console.log(res);
            });
        }
        else if (tablename == "tblPalletMain" || tablename == "tblPalletDetails") {
            this.api.updatestnnumberinpallet({
                STNNumber: this.STNnumber,
                Header: header,
                IsReturned: '1'
            }).subscribe((res) => {
                console.log(res);
            });
        }
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            // this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
            // this.Header=warehousedata.rows.item(0).Header;
            // this.header=this.HeaderPrefix+this.Header;
        });
    }
    checked(ev, i, data) {
        console.log(ev, i, data);
        if (this.OutBounddatadetails[i].selected == false) {
            this.OutBounddatadetails[i].selected = true;
        }
        else {
            this.OutBounddatadetails[i].selected = false;
        }
        console.log(this.OutBounddatadetails);
    }
    clear(ev) {
        if (ev.detail.value == '') {
            this.show = false;
            this.OutBounddatadetails = [];
            this.length = 0;
        }
    }
};
WhreturnsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_2__.LoadercontrollerService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService }
];
WhreturnsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-whreturns',
        template: _raw_loader_whreturns_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_whreturns_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], WhreturnsPage);



/***/ }),

/***/ 56658:
/*!************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/whreturns/whreturns.page.scss ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJ3aHJldHVybnMucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 95110:
/*!**************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/whreturns/whreturns.page.html ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>WH Returns</ion-title>\n  </ion-toolbar>\n  <ion-row>\n     <ion-col size=\"12\">\n      <ion-input (ionChange)=\"clear($event)\" (keyup.enter)=\"checksapidnew()\"  [(ngModel)]=\"checksapidinput\"  class=\"ionselectborder bgcolor\"  placeholder=\"Enter SAP Id\"  type=\"text\" style=\"background: white;\">\n     </ion-input>   \n    </ion-col>\n  </ion-row>\n  <!-- <ion-row > -->\n     \n      <ion-searchbar *ngIf=\"this.show\" style=\"padding: 0 5px 5px 5px;\" placeholder=\"Filter OuterId\" [(ngModel)]=\"filtername\" animated=\"true\"></ion-searchbar>\n \n <!-- </ion-row> -->\n</ion-header>\n\n<ion-content class=\"contentbg\">\n  \n  <div   style=\"border:solid 1px\">\n    \n    <ion-row class=\"ionrowborder1 width100\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n      <ion-col size=\"5\">\n        <ion-tem>\n        <ion-checkbox slot=\"end\" checked=\"{{this.checked1}}\" (click)=\"checkedalldata()\"></ion-checkbox>\n      </ion-tem>\n      </ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.OutBounddatadetails | filter:filtername;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\" *ngIf=\"data.OuterId\">{{data.OuterId}}</ion-col>\n   \n   <ion-col size=\"5\" >  \n    <ion-tem>\n    <ion-checkbox slot=\"end\" checked=\"{{this.checked2}}\" (ionChange)=\"checked($event,i,data)\"  [(ngModel)]=\"data.selected\"></ion-checkbox>\n  </ion-tem>\n</ion-col>\n </ion-row>\n  </div>\n \n</ion-content>\n<ion-footer class=\"footerbg\">\n  <ion-row>    \n    <ion-col size=\"12\">\n      <ion-input placeholder=\"Enter STN Number\"  [(ngModel)]=\"STNnumber\" class=\"ionselectborder bgcolor\"   type=\"text\" style=\"background: white;\">\n      </ion-input>   \n    </ion-col>\n  </ion-row>\n  <ion-row>\n    <ion-col size=\"12\">\n      <p style=\"text-align: left;\">Total Ids: {{this.length}}</p>\n    </ion-col>     \n  </ion-row>\n  <div class=\"btn-group\" style=\"float: left;\">  \n    <ion-button class=\"iongreenbutton\" (click)=\"btnClick()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExt()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n    </ion-button>\n  </div> \n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_whreturns_whreturns_module_ts.js.map