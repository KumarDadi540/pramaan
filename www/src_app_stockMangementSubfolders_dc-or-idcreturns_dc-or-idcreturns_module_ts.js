(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_dc-or-idcreturns_dc-or-idcreturns_module_ts"],{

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

/***/ 43646:
/*!**********************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns-routing.module.ts ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DcOrIdcreturnsPageRoutingModule": () => (/* binding */ DcOrIdcreturnsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _dc_or_idcreturns_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dc-or-idcreturns.page */ 10138);




const routes = [
    {
        path: '',
        component: _dc_or_idcreturns_page__WEBPACK_IMPORTED_MODULE_0__.DcOrIdcreturnsPage
    }
];
let DcOrIdcreturnsPageRoutingModule = class DcOrIdcreturnsPageRoutingModule {
};
DcOrIdcreturnsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], DcOrIdcreturnsPageRoutingModule);



/***/ }),

/***/ 27941:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DcOrIdcreturnsPageModule": () => (/* binding */ DcOrIdcreturnsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _dc_or_idcreturns_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dc-or-idcreturns-routing.module */ 43646);
/* harmony import */ var _dc_or_idcreturns_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dc-or-idcreturns.page */ 10138);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ng2-search-filter */ 44981);








let DcOrIdcreturnsPageModule = class DcOrIdcreturnsPageModule {
};
DcOrIdcreturnsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _dc_or_idcreturns_routing_module__WEBPACK_IMPORTED_MODULE_0__.DcOrIdcreturnsPageRoutingModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__.Ng2SearchPipeModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule
        ],
        declarations: [_dc_or_idcreturns_page__WEBPACK_IMPORTED_MODULE_1__.DcOrIdcreturnsPage]
    })
], DcOrIdcreturnsPageModule);



/***/ }),

/***/ 10138:
/*!************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.page.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DcOrIdcreturnsPage": () => (/* binding */ DcOrIdcreturnsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_dc_or_idcreturns_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./dc-or-idcreturns.page.html */ 97562);
/* harmony import */ var _dc_or_idcreturns_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dc-or-idcreturns.page.scss */ 21488);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);











let DcOrIdcreturnsPage = class DcOrIdcreturnsPage {
    constructor(router, modal, api, loaderservice, network, sqlservice) {
        this.router = router;
        this.modal = modal;
        this.api = api;
        this.loaderservice = loaderservice;
        this.network = network;
        this.sqlservice = sqlservice;
        this.OutBounddatadetails = [];
        this.Data1 = [];
        this.stnnumber = '';
        this.setoffvalue = '';
        this.trueFormControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(false);
        this.falseFormControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(false);
        this.tfalseFormControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(false);
        this.value = [];
        this.radiovalue = '';
    }
    ngOnInit() {
    }
    btnExt() {
        this.router.navigate(['/stock-management']);
    }
    btnClick() {
        if (this.OutBounddatadetails.length != 0) {
            if (this.radiovalue != '') {
                if (this.radiovalue == "SO") {
                    if (this.setoffvalue != '') {
                        this.nextclick(this.setoffvalue, "setoff");
                    }
                    else {
                        alert("Please Enter SetOff Value.");
                    }
                }
                else if (this.radiovalue == "ReturnSetoff") {
                    if (this.stnnumber != '') {
                        this.nextclick(this.stnnumber, "stnnumber");
                    }
                    else {
                        alert("Please Enter STN Number Value.");
                    }
                }
                else {
                    this.nextclick('', "directreturn");
                }
            }
            else {
                alert("Please Select RadioButton.");
            }
        }
        else {
            alert("No Data Found.");
        }
    }
    nextclick(data, method) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const k = this.OutBounddatadetails.length;
            this.loaderservice.present();
            for (let j = 0; j < k; j++) {
                this.header = this.Data[j].Main[0].Header;
                console.log(this.header);
                yield this.btnUpload(this.Data[j], this.Data[j].TableName, this.header, method, data);
                if ((j + 1) == k) {
                    for (let y = 0; y < this.OutBounddatadetails.length; y++) {
                        if (this.OutBounddatadetails[y].selected == true) {
                            this.value.push(this.OutBounddatadetails[y].OuterId);
                        }
                        if ((y + 1) == this.OutBounddatadetails.length) {
                            this.value1 = this.value;
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            console.log(date + ' ' + time);
                            this.createdon = date + ' ' + time;
                            this.api.dcidcWHreturnsSave({ SapId: this.OutBounddata.OutBoundMainData.SapId,
                                ReturnDate: this.createdon,
                                SourceWHID: this.OutBounddata.OutBoundMainData.WareHouseID,
                                DestinationWHID: this.warehousedetails.Wid,
                                IsAccepted: "0",
                                AcceptedDate: this.createdon,
                                OuterId: this.value1
                            }).subscribe((res) => {
                                console.log(res);
                                this.OutBounddatadetails = [];
                                this.stnnumber = '';
                                this.checksapidinput = '';
                                this.setoffvalue = '';
                                this.showsetoff = false;
                                this.showreturn = false;
                                this.length = 0;
                                this.loaderservice.dismiss();
                            });
                        }
                    }
                }
            }
        });
    }
    btnUpload(Data, tablename, header, method, data) {
        if (tablename == "tblInBoundMain" || tablename == "tblInBoundDetail") {
            if (method == "setoff") {
                this.api.dcidcupdatestnininbound({
                    STNNumber: data,
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else if (method == "stnnumber") {
                this.api.dcidcupdatestnininbound({
                    STNNumber: data,
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else {
                this.api.dcidc1updatestnininbound({
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
        }
        else if (tablename == "tblPalletMain" || tablename == "tblPalletDetails") {
            if (method == "setoff") {
                this.api.deidcupdatestnnumberinpallet({
                    STNNumber: data,
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else if (method == "stnnumber") {
                this.api.deidcupdatestnnumberinpallet({
                    STNNumber: data,
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
            else {
                this.api.deidc1updatestnnumberinpallet({
                    Header: header,
                    IsReturned: '1'
                }).subscribe((res) => {
                    console.log(res);
                });
            }
        }
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        console.log(this.warehousedetails);
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            //  this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
            //  this.Header=warehousedata.rows.item(0).Header;
            //  this.header=this.HeaderPrefix+this.Header;  
            //  console.log(this.Header,this.header); 
        });
    }
    clear(ev) {
        if (ev.detail == '') {
            this.show = false;
            this.OutBounddatadetails = [];
            this.length = 0;
        }
    }
    checksapidnew() {
        this.loaderservice.present();
        if (this.checksapidinput != '') {
            this.api.dcidcchecksapinreturns({
                SapId: this.checksapidinput
            }).subscribe((res1) => {
                console.log(res1);
                console.log(this.checksapidinput);
                if (res1.status == "success") {
                    this.api.dcidc({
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
    // firstvaluecheck(ev){
    //   console.log(ev);
    //   if(ev.detail.checked==true){
    //     this.showsetoff=true;
    //     this.showreturn=false; 
    //     this.checked1=true;
    //     this.checked2=false;
    //   }else{
    //     this.checked1=false;
    //     this.checked2=false;
    //     this.showsetoff=false;
    //     this.showreturn=false; 
    //   }
    //   // this.truesetoff=this.trueFormControl; 
    //   this.falseFormControl.setValue(false);
    //   this.tfalseFormControl.setValue(false);
    //   // this.truereturn=this.falseFormControl;
    //   // this.truedirectsetoff=this.tfalseFormControl;
    // }
    // firstvaluecheck1(ev){
    //   console.log(ev);
    //   if(ev.detail.checked==true){   
    //     this.trueFormControl.setValue(false); 
    //     this.tfalseFormControl.setValue(false);
    //     this.showsetoff=false;
    //     this.showreturn=true; 
    //     this.checked2=true;
    //     this.checked1=false;
    //   }else{
    //     this.checked2=false;
    //     this.checked1=false;
    //     this.showsetoff=false;
    //     this.showreturn=false; 
    //   }
    //   // this.truesetoff=this.trueFormControl;
    //   // this.truereturn=this.falseFormControl;
    //   // this.truedirectsetoff=this.tfalseFormControl;
    // }
    // firstvaluecheck2(ev){
    //   console.log(ev);
    //   if(ev.detail.checked==true){
    //     this.showsetoff=false;
    //     this.showreturn=false; 
    //   }else{
    //     this.showsetoff=false;
    //     this.showreturn=false; 
    //   }
    //   this.falseFormControl.setValue(false);
    //   this.trueFormControl.setValue(false); 
    //   // this.truesetoff=this.trueFormControl;
    //   // this.truereturn=this.falseFormControl;
    //   // this.truedirectsetoff=this.tfalseFormControl; 
    // }
    RadioChange(ev) {
        console.log(ev);
        this.radiovalue = ev.detail.value;
        if (ev.detail.value == "SO") {
            this.showsetoff = true;
            this.showreturn = false;
        }
        else if (ev.detail.value == "ReturnSetoff") {
            this.showsetoff = false;
            this.showreturn = true;
        }
        else {
            this.showsetoff = false;
            this.showreturn = false;
        }
    }
};
DcOrIdcreturnsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ModalController },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__.LoadercontrollerService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_5__.SqlService }
];
DcOrIdcreturnsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
        selector: 'app-dc-or-idcreturns',
        template: _raw_loader_dc_or_idcreturns_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_dc_or_idcreturns_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], DcOrIdcreturnsPage);



/***/ }),

/***/ 21488:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.page.scss ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".setoff {\n  text-align: center;\n  background: green;\n  color: white;\n  font-weight: bold;\n}\n\n.tablebg {\n  background: #add8e6bd;\n  border: solid 1px;\n  height: 31vh !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImRjLW9yLWlkY3JldHVybnMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksa0JBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7RUFDQSxpQkFBQTtFQUNBLHVCQUFBO0FBRUoiLCJmaWxlIjoiZGMtb3ItaWRjcmV0dXJucy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuc2V0b2Zme1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBiYWNrZ3JvdW5kOiBncmVlbjtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4udGFibGViZ3tcbiAgICBiYWNrZ3JvdW5kOiAjYWRkOGU2YmQ7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHg7XG4gICAgaGVpZ2h0OiAzMXZoIWltcG9ydGFudDtcbn0gIl19 */");

/***/ }),

/***/ 97562:
/*!****************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.page.html ***!
  \****************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>DC / IDC Return</ion-title>\n  </ion-toolbar>\n\n  <ion-row>\n    \n      <ion-col size=\"12\">\n       <ion-input (ionChange)=\"clear($event)\" (keyup.enter)=\"checksapidnew()\"  [(ngModel)]=\"checksapidinput\"  class=\"ionselectborder bgcolor\"  placeholder=\"Enter SAP Id\"  type=\"text\" style=\"background: white;\">\n      </ion-input>   \n     </ion-col>\n   </ion-row> \n\n</ion-header>\n\n<ion-content class=\"contentbg\">\n   \n\n  <h4 class=\"setoff\">Set OFF Method</h4>\n  <ion-row>\n    <ion-radio-group style=\"width: 100%;\" (ionChange)=\"RadioChange($event)\">\n      <ion-item>\n        <ion-radio value=\"SO\"></ion-radio> \n        <ion-label style=\"margin-left: 10px;\">S.O</ion-label>\n      </ion-item>\n     \n      <ion-item>        \n        <ion-radio value=\"ReturnSetoff\"></ion-radio>\n        <ion-label style=\"margin-left: 10px;\">Return Setoff</ion-label>\n      </ion-item>\n      \n      <ion-item>\n        <ion-radio value=\"DirectSetoff\"></ion-radio>\n        <ion-label  style=\"margin-left: 10px;\">Direct Setoff</ion-label>\n      </ion-item>\n      </ion-radio-group>\n  </ion-row>\n  \n    <ion-row  style=\"width: 100%;\" *ngIf=\"this.showsetoff\" >\n      <ion-col size=\"6\"><p style=\"text-align: left;\">Set off:</p></ion-col>\n     <ion-col size=\"6\">\n       <ion-input [(ngModel)]=\"setoffvalue\" class=\"ionselectborder bgcolor\"   type=\"text\" style=\"background: white;\">\n      </ion-input>   \n     </ion-col>\n   </ion-row>\n   \n   <ion-row  style=\"width: 100%;\" *ngIf=\"this.showreturn\">\n      <ion-col size=\"6\"><p style=\"text-align: left;\">STN Number:</p></ion-col>\n     <ion-col size=\"6\">\n       <ion-input  class=\"ionselectborder bgcolor\" [(ngModel)]=\"stnnumber\"  type=\"text\" style=\"background: white;\">\n      </ion-input>   \n     </ion-col>\n   </ion-row>   \n \n  <h4 class=\"setoff\">Details</h4>\n \n  <div   style=\"border:solid 1px\">\n    \n    <ion-row class=\"ionrowborder1 width100\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n      <ion-col size=\"10\">OuterId</ion-col>\n      \n    </ion-row>\n   \n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.OutBounddatadetails;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\" *ngIf=\"data.OuterId\">{{data.OuterId}}</ion-col>\n    </ion-row>\n  </div>\n \n\n   \n \n</ion-content>\n<ion-footer class=\"footerbg\">\n  <p>Total Ids : {{this.length}}</p>\n  <div  style=\"float: left;\">\n    <!-- <button (click)=\"btnNew()\">New</button> -->\n    <ion-button class=\"iongreenbutton\" (click)=\"btnClick()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n    </ion-button>\n  </div>\n  <div  style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExt()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n    </ion-button>\n  </div> \n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_dc-or-idcreturns_dc-or-idcreturns_module_ts.js.map