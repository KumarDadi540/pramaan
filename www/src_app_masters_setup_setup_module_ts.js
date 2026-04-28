(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_setup_setup_module_ts"],{

/***/ 49154:
/*!*******************************************************!*\
  !*** ./src/app/masters/setup/setup-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SetupPageRoutingModule": () => (/* binding */ SetupPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _setup_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./setup.page */ 26019);




const routes = [
    {
        path: '',
        component: _setup_page__WEBPACK_IMPORTED_MODULE_0__.SetupPage
    }
];
let SetupPageRoutingModule = class SetupPageRoutingModule {
};
SetupPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SetupPageRoutingModule);



/***/ }),

/***/ 85625:
/*!***********************************************!*\
  !*** ./src/app/masters/setup/setup.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SetupPageModule": () => (/* binding */ SetupPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _setup_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./setup-routing.module */ 49154);
/* harmony import */ var _setup_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setup.page */ 26019);







let SetupPageModule = class SetupPageModule {
};
SetupPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _setup_routing_module__WEBPACK_IMPORTED_MODULE_0__.SetupPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_setup_page__WEBPACK_IMPORTED_MODULE_1__.SetupPage]
    })
], SetupPageModule);



/***/ }),

/***/ 26019:
/*!*********************************************!*\
  !*** ./src/app/masters/setup/setup.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SetupPage": () => (/* binding */ SetupPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_setup_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./setup.page.html */ 88570);
/* harmony import */ var _setup_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setup.page.scss */ 80794);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 39895);







let SetupPage = class SetupPage {
    constructor(formbuilder, router, sqlserivce) {
        this.formbuilder = formbuilder;
        this.router = router;
        this.sqlserivce = sqlserivce;
        this.ischecked = 0;
        this.checked = false;
        this.setupForm = this.formbuilder.group({
            ichp: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            inneridprefix: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            outeridprefix: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            inneridseriesstart: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            inneridseriesend: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            outeridseriesstart: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            outeridseriesend: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            networkmode: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    btnSave() {
        console.log(this.warehousedetails);
        console.log(this.warehousedetails.HeaderPrefix);
        this.submitted = true;
        if (this.setupForm.valid) {
            console.log(this.setupForm.value.inneridseriesstart, this.setupForm.value.inneridseriesend);
            console.log(this.setupForm.value.inneridseriesstart < this.setupForm.value.inneridseriesend);
            // console.log(this.setupForm.value.inneridseriesstart>this.setupForm.value.inneridseriesend)
            if (this.setupForm.value.inneridseriesstart < this.setupForm.value.inneridseriesend) {
                if (this.setupForm.value.outeridseriesstart < this.setupForm.value.outeridseriesend) {
                    console.log(this.setupForm.value);
                    let ischecked = {
                        ischeckedprefix: this.ischecked
                    };
                    let HeaderPrefix1 = {
                        HeaderPrefix: this.warehousedetails.HeaderPrefix
                    };
                    let warehouseid = {
                        WareHouseId: this.warehousedetails.Wid
                    };
                    let data = Object.assign(Object.assign(Object.assign(Object.assign({}, this.setupForm.value), ischecked), HeaderPrefix1), warehouseid);
                    console.log(data);
                    this.sqlserivce.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res) => {
                        if (res.rows.length == "0") {
                            this.sqlserivce.inserttblCodePrefixes(data).then((res1) => {
                                alert("Successfully Created.");
                                this.setupForm.reset();
                                this.ionViewWillEnter();
                            }).catch((err) => {
                                alert("Insertion Error...");
                            });
                        }
                        else {
                            console.log(data);
                            //  alert("codeprefixes already exisits.");
                            this.sqlserivce.updatetblCodePrefixesbywarehouseid(data).then((res2) => {
                                alert("Updated Data Successfully.");
                            }).catch((err) => {
                                alert("Updation Error...");
                            });
                        }
                    });
                }
                else {
                    alert("OuterIdEndNumber is greater than OuterIdStartNumber.");
                }
            }
            else {
                alert("InneridEndNumber is greater than InnerIdStartNumber.");
            }
        }
        else {
            alert("please enter all details");
            return false;
        }
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    itemcodeprefix(ev) {
        console.log(ev);
        if (ev.detail.checked == true) {
            this.ischecked = 1;
        }
        else {
            this.ischecked = 0;
        }
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        console.log(this.warehousedetails);
        console.log(this.warehousedetails.HeaderPrefix);
        this.sqlserivce.gettblCodePrefixeswid(this.warehousedetails.Wid).then((res) => {
            console.log(res);
            if (res.rows.length == "0") {
            }
            else {
                this.HeaderPrefix = res.rows.item(0).HeaderPrefix;
                this.ItemCodeHasPrefix = res.rows.item(0).ItemCodeHasPrefix;
                if (this.ItemCodeHasPrefix == 1) {
                    this.checked = true;
                }
                else {
                    this.checked = false;
                }
                console.log(res.rows.item(0), "res.rows.item(0)");
                this.ItemCodePrefix = res.rows.item(0).ItemCodePrefix;
                console.log(this.ItemCodeHasPrefix, this.ItemCodePrefix);
                this.InnerIdPrefix = res.rows.item(0).InnerIdPrefix;
                this.OuterIdPrefix = res.rows.item(0).OuterIdPrefix;
                this.InnerIdStartNumber = res.rows.item(0).InnerIdStartNumber;
                this.InnerIdEndNumber = res.rows.item(0).InnerIdEndNumber;
                this.OuterIdStartNumber = res.rows.item(0).OuterIdStartNumber;
                this.OuterIdEndNumber = res.rows.item(0).OuterIdEndNumber;
                this.networkmode = res.rows.item(0).NetworkMode;
                this.Header = res.rows.item(0).Header;
                console.log(this.networkmode);
            }
        });
    }
};
SetupPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService }
];
SetupPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-setup',
        template: _raw_loader_setup_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_setup_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], SetupPage);



/***/ }),

/***/ 80794:
/*!***********************************************!*\
  !*** ./src/app/masters/setup/setup.page.scss ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzZXR1cC5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 88570:
/*!*************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/setup/setup.page.html ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Setup</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content class=\"content\">\n  <form [formGroup]=\"setupForm\">\n<ion-row>\n  <ion-col offset=\"2\"  size=\"8\" >    \n       <ion-item lines=\"none\">\n        <ion-checkbox checked=\"{{this.checked}}\" (ionChange)=\"itemcodeprefix($event)\"></ion-checkbox>\n        <ion-label class=\"ion-text-right\">Item Code has prefix</ion-label>\n       \n      </ion-item>\n      </ion-col>\n  <ion-col size=\"2\">\n     <ion-input  class=\"ionselectborder\" value=\"{{this.ItemCodePrefix}}\"  formControlName=\"ichp\"  type=\"text\">\n    </ion-input>   </ion-col>\n</ion-row>\n<!-- <ion-row>\n  <ion-col   size=\"6\"  class=\"ion-text-right\">    \n    <p>\n      Header:</p>\n      </ion-col>\n  <ion-col size=\"6\">\n     <ion-input  class=\"ionselectborder\" value=\"{{this.Header}}\"  readonly type=\"text\">\n    </ion-input>   </ion-col>\n</ion-row> -->\n<ion-row>\n  <ion-col offset=\"2\" size=\"8\" class=\"ion-text-right\">\n    <p>\n    InnerId Prefix:</p></ion-col>\n  <ion-col size=\"2\">\n   <ion-input type=\"text\" value=\"{{this.InnerIdPrefix}}\" formControlName=\"inneridprefix\"  class=\"ionselectborder\">\n    </ion-input>\n   </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col offset=\"2\" size=\"8\" class=\"ion-text-right\">\n    <p>\n    OuterId Prefix:\n  </p>\n  </ion-col>\n  <ion-col size=\"2\">\n   <ion-input type=\"text\" value=\"{{this.OuterIdPrefix}}\" class=\"ionselectborder\" formControlName=\"outeridprefix\" ></ion-input>\n   </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col size=\"6\"  class=\"ion-text-right\">\n    <p> InnerId Series From:</p>\n   </ion-col>\n  <ion-col size=\"6\">\n   <ion-input type=\"number\" value=\"{{this.InnerIdStartNumber}}\" formControlName=\"inneridseriesstart\"   class=\"ionselectborder\">\n   </ion-input> \n  </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col size=\"6\"  class=\"ion-text-right\">\n    <p>\n    InnerId Series To:</p>\n  </ion-col>\n  <ion-col size=\"6\">\n   <ion-input type=\"number\"  value=\"{{this.InnerIdEndNumber}}\" formControlName=\"inneridseriesend\"  class=\"ionselectborder\">\n  </ion-input>\n\n  </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col size=\"6\" class=\"ion-text-right\">\n    <p>OuterId Series From:</p></ion-col>\n  <ion-col size=\"6\">\n   <ion-input type=\"number\"  value=\"{{this.OuterIdStartNumber}}\" formControlName=\"outeridseriesstart\"  class=\"ionselectborder\">\n  </ion-input>\n  </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col size=\"6\" class=\"ion-text-right\">\n    <p>OuterId Series To:</p></ion-col>\n  <ion-col size=\"6\">\n   <ion-input type=\"number\"  value=\"{{this.OuterIdEndNumber}}\" formControlName=\"outeridseriesend\"  class=\"ionselectborder\">\n  </ion-input> \n  </ion-col>\n</ion-row>\n<div style=\"text-align: right;\">\n  <ion-radio-group formControlName=\"networkmode\"  value=\"{{this.networkmode}}\">\n    <ion-row>\n      <ion-col size=\"6\">\n        <ion-item  lines=\"none\" class=\"ion-text-right\">          \n          <ion-radio value=\"online\"  style=\"margin-left: 36px;\"></ion-radio>\n          <ion-label> On-Line</ion-label>\n        </ion-item>\n      </ion-col>\n      <ion-col size=\"6\">\n        <ion-item  lines=\"none\"  class=\"ion-text-right\">          \n          <ion-radio value=\"offline\" style=\"margin-left: 36px;\"></ion-radio>\n          <ion-label>Off-Line</ion-label>\n        </ion-item>\n      </ion-col>\n    </ion-row>\n   \n\n   \n    </ion-radio-group>\n \n</div>\n</form>\n<!-- <div>\n  <ion-button class=\"ionbtn\"  (click)=\"btnSave()\">Save</ion-button>\n  <ion-button class=\"ionbtn1\"  (click)=\"btnExit()\">Exit</ion-button>\n\n</div> -->\n</ion-content>\n<ion-footer>  \n    <div class=\"btn-group\">\n      <ion-button class=\"ionbtn iongreenbutton\"  (click)=\"btnSave()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n      <ion-button class=\"ionbtn1 ionredbutton\"   style=\"float: right;\" (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_setup_setup_module_ts.js.map