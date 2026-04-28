(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_dashboard_dashboard_module_ts"],{

/***/ 50425:
/*!*******************************************************!*\
  !*** ./src/app/dashboard/dashboard-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DashboardPageRoutingModule": () => (/* binding */ DashboardPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _dashboard_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard.page */ 65935);




const routes = [
    {
        path: '',
        component: _dashboard_page__WEBPACK_IMPORTED_MODULE_0__.DashboardPage
    }
];
let DashboardPageRoutingModule = class DashboardPageRoutingModule {
};
DashboardPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], DashboardPageRoutingModule);



/***/ }),

/***/ 34814:
/*!***********************************************!*\
  !*** ./src/app/dashboard/dashboard.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DashboardPageModule": () => (/* binding */ DashboardPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard-routing.module */ 50425);
/* harmony import */ var _dashboard_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.page */ 65935);
/* harmony import */ var _sharedmodule__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../sharedmodule */ 99155);








let DashboardPageModule = class DashboardPageModule {
};
DashboardPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_0__.DashboardPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule,
            _sharedmodule__WEBPACK_IMPORTED_MODULE_2__.SharedModule
        ],
        declarations: [_dashboard_page__WEBPACK_IMPORTED_MODULE_1__.DashboardPage]
    })
], DashboardPageModule);



/***/ }),

/***/ 65935:
/*!*********************************************!*\
  !*** ./src/app/dashboard/dashboard.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DashboardPage": () => (/* binding */ DashboardPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_dashboard_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./dashboard.page.html */ 52836);
/* harmony import */ var _dashboard_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.page.scss */ 38043);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 80476);






let DashboardPage = class DashboardPage {
    constructor(router, popoverController, ViewController) {
        this.router = router;
        this.popoverController = popoverController;
        this.ViewController = ViewController;
    }
    ngOnInit() { }
    ionViewWillEnter() {
        localStorage.removeItem("finalserveruploadinBMain");
        localStorage.removeItem("finalserveruploadpalletMain");
        localStorage.removeItem("finalserveruploadoutboundmain");
        localStorage.removeItem("inneridSavedLocal");
        localStorage.removeItem("palletdatasavedlocal");
        localStorage.removeItem("outbounddatasavedlocal");
        localStorage.removeItem("sessioncount");
        localStorage.removeItem("childcount");
        localStorage.removeItem("keyboardenable");
        localStorage.removeItem("headertabledata");
        localStorage.removeItem("movementDtoMain");
        localStorage.removeItem("movementMaintoD");
        localStorage.removeItem("flushstock");
        this.usernamedata = JSON.parse(localStorage.getItem("warehouseloginDetails"));
        console.log(this.usernamedata);
        this.username = this.usernamedata.UserName;
        console.log(this.usernamedata);
        this.warehouse = JSON.parse(localStorage.getItem('warehouse'));
        this.code = this.warehouse.Wid;
    }
    // btnUsers(){
    //  this.router.navigate(['/users']);
    // }
    // products(){
    //  this.router.navigate(['/products']);
    // }
    // storelocations(){
    //   this.router.navigate(['/storelocations']);
    // }
    // permissions(){
    //   this.router.navigate(['/permissions']);
    // }
    // setup(){
    //   this.router.navigate(['/setup']);
    // }  
    // stockAcceptance(){
    //   this.router.navigate(['/stock-acceptance']);
    // }
    // inbound(){
    //   this.router.navigate(['/inbound']);
    // }
    // palletpackage(){
    //   this.router.navigate(['/pallet']);
    // }
    btnlogo1() {
        this.router.navigate(['/search']);
    }
    btnlogo2() {
        this.router.navigate(['/day-statistics']);
    }
    btnlogo3() {
        this.router.navigate(['/stockledger']);
    }
    btnlogo4() {
        this.router.navigate(['/stock-management']);
    }
    btnlogo6() {
        this.router.navigate(['/server-upload']);
    }
    btnlogo5() {
        this.router.navigate(['/backup']);
    }
};
DashboardPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.PopoverController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.ModalController }
];
DashboardPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-dashboard',
        template: _raw_loader_dashboard_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_dashboard_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], DashboardPage);



/***/ }),

/***/ 99155:
/*!*********************************!*\
  !*** ./src/app/sharedmodule.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SharedModule": () => (/* binding */ SharedModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _tabscomponent_tabscomponent_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tabscomponent/tabscomponent.component */ 50693);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);





let SharedModule = class SharedModule {
};
SharedModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [_tabscomponent_tabscomponent_component__WEBPACK_IMPORTED_MODULE_0__.TabscomponentComponent],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule,
            // SharedModuleNew   
        ],
        exports: [
            _tabscomponent_tabscomponent_component__WEBPACK_IMPORTED_MODULE_0__.TabscomponentComponent,
        ],
        schemas: [
            _angular_core__WEBPACK_IMPORTED_MODULE_2__.CUSTOM_ELEMENTS_SCHEMA
        ]
    })
], SharedModule);



/***/ }),

/***/ 50693:
/*!**********************************************************!*\
  !*** ./src/app/tabscomponent/tabscomponent.component.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TabscomponentComponent": () => (/* binding */ TabscomponentComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_tabscomponent_component_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./tabscomponent.component.html */ 25929);
/* harmony import */ var _tabscomponent_component_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tabscomponent.component.scss */ 26997);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _popover_popover_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../popover/popover.component */ 58446);
/* harmony import */ var _popover1_popover1_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../popover1/popover1.component */ 88345);
/* harmony import */ var _popover2_popover2_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../popover2/popover2.component */ 70488);









let TabscomponentComponent = class TabscomponentComponent {
    constructor(alertController, router, popoverController, ViewController) {
        this.alertController = alertController;
        this.router = router;
        this.popoverController = popoverController;
        this.ViewController = ViewController;
        this.colorName = '';
    }
    presentPopover(ev) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            console.log(ev);
            this.popoverController.dismiss();
            console.log(ev);
            if (ev == "Masters") {
                this.colorName = 'Masters';
                const popover = yield this.popoverController.create({
                    component: _popover_popover_component__WEBPACK_IMPORTED_MODULE_2__.PopoverComponent,
                    showBackdrop: false,
                    cssClass: 'popover-top-right',
                    // translucent: true
                });
                yield popover.present();
                const { role } = yield popover.onDidDismiss();
                console.log('onDidDismiss resolved with role', role, ev);
            }
            else if (ev == "Transactions") {
                this.colorName = 'Transactions';
                const popover = yield this.popoverController.create({
                    component: _popover1_popover1_component__WEBPACK_IMPORTED_MODULE_3__.Popover1Component,
                    cssClass: 'popover-top-right1',
                    showBackdrop: false,
                });
                yield popover.present();
                const { role } = yield popover.onDidDismiss();
                console.log('onDidDismiss resolved with role', role, ev);
            }
            else if (ev == "Reports") {
                this.colorName = 'Reports';
                const popover = yield this.popoverController.create({
                    component: _popover2_popover2_component__WEBPACK_IMPORTED_MODULE_4__.Popover2Component,
                    cssClass: 'popover-top-right2',
                    showBackdrop: false,
                });
                yield popover.present();
                const { role } = yield popover.onDidDismiss();
                console.log('onDidDismiss resolved with role', role, ev);
            }
            // const { role } = await popover.onDidDismiss();
            // console.log('onDidDismiss resolved with role', role);
        });
    }
    permissions() {
        this.colorName = 'Permissions';
        this.popoverController.dismiss();
        this.router.navigate(['/permissions']);
    }
    ngOnInit() {
    }
};
TabscomponentComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.PopoverController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController }
];
TabscomponentComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-tabscomponent',
        template: _raw_loader_tabscomponent_component_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_tabscomponent_component_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], TabscomponentComponent);



/***/ }),

/***/ 38043:
/*!***********************************************!*\
  !*** ./src/app/dashboard/dashboard.page.scss ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".logo {\n  width: 190px;\n  margin-top: 18%;\n}\n\n.version {\n  text-align: center;\n  color: #fff;\n}\n\n.WHcode {\n  text-align: center;\n  color: fff;\n  font-weight: bold;\n}\n\n.User {\n  text-align: center;\n  color: fff;\n  font-weight: bold;\n}\n\n.optioins {\n  padding: 12px;\n  margin: 0px;\n  font-weight: bold;\n  color: #3880ff;\n}\n\n.optioins:hover {\n  background: #3880ff;\n  color: white;\n  border: solid 1px;\n  font-weight: bold;\n  border-radius: 5px;\n}\n\n.card {\n  border: solid 2px;\n  padding: 5px;\n}\n\n.hr {\n  background: black;\n  margin: 0px;\n  border-width: 1px;\n}\n\n/* Tooltip container */\n\n.tooltip {\n  position: relative;\n  display: inline-block;\n  padding-top: 8px;\n  padding-bottom: 8px;\n}\n\n/* Tooltip text */\n\n.tooltip .tooltiptext {\n  visibility: hidden;\n  width: 197px;\n  color: #fff;\n  text-align: left;\n  padding: 5px 0;\n  border-radius: 6px;\n  bottom: 100%;\n  left: 88%;\n  margin-left: -60px;\n  /* Position the tooltip text - see examples below! */\n  position: absolute;\n  z-index: 1;\n}\n\n.tooltip1 .tooltiptext1 {\n  visibility: hidden;\n  width: 220px;\n  color: #fff;\n  text-align: left;\n  padding: 5px 0;\n  border-radius: 6px;\n  bottom: 100%;\n  left: 0;\n  margin-left: -60px;\n  /* Position the tooltip text - see examples below! */\n  position: absolute;\n  z-index: 1;\n}\n\n/* Show the tooltip text when you mouse over the tooltip container */\n\n.tooltip:hover .tooltiptext {\n  visibility: visible;\n}\n\n.btn-group button {\n  color: black;\n  /* White text */\n  padding: 7px 8px;\n  /* Some padding */\n  cursor: pointer;\n  /* Pointer/hand icon */\n  float: left;\n  /* Float the buttons side by side */\n  font-weight: bold;\n  font-size: 15px;\n}\n\n.btn-group button:not(:last-child) {\n  border-right: none;\n  /* Prevent double borders */\n}\n\n/* Clear floats (clearfix hack) */\n\n.btn-group:after {\n  content: \"\";\n  clear: both;\n  display: table;\n}\n\n/* Add a background color on hover */\n\n.btn-group button:hover {\n  background-color: white;\n  border: solid 1px;\n}\n\n.imgres {\n  width: 50px;\n  height: 50px;\n}\n\nion-tab-button {\n  --ripple-color: blue;\n  --background: #bf3131 !important;\n  height: 50px;\n  font-size: 9px;\n  margin-left: 0.5px;\n  margin-right: 0.5px;\n  --color: #fff;\n  --color-selected: #428cff;\n}\n\nion-tab-button ion-icon {\n  height: 20px;\n  color: #fff;\n}\n\nion-tab-button.tab-selected {\n  height: 80px;\n  --background: #000!important;\n  margin-left: 0.5px;\n  margin-right: 0.5px;\n  height: 60px;\n  border-top-left-radius: 4px;\n  border-top-right-radius: 4px;\n  font-size: 9px;\n  --color-selected: #428cff;\n}\n\nion-tab-button.tab-selected ion-icon {\n  color: #428cff;\n  height: 20px;\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImRhc2hib2FyZC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBRUEsZUFBQTtBQUFKOztBQUVBO0VBQ0ksa0JBQUE7RUFDQSxXQUFBO0FBQ0o7O0FBQ0E7RUFDSSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxpQkFBQTtBQUVKOztBQUFBO0VBQ0ksa0JBQUE7RUFDQSxVQUFBO0VBQ0EsaUJBQUE7QUFHSjs7QUFEQTtFQUNJLGFBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0FBSUo7O0FBRkE7RUFDSSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7QUFLSjs7QUFIQTtFQUNJLGlCQUFBO0VBQ0EsWUFBQTtBQU1KOztBQUpBO0VBQ0ksaUJBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7QUFPSjs7QUFKQSxzQkFBQTs7QUFDQTtFQUNJLGtCQUFBO0VBQ0EscUJBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0FBT0o7O0FBSEUsaUJBQUE7O0FBQ0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFFQSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFFRixZQUFBO0VBQ0EsU0FBQTtFQUNBLGtCQUFBO0VBRUUsb0RBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFHSjs7QUFBQztFQUNHLGtCQUFBO0VBQ0EsWUFBQTtFQUVBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUVGLFlBQUE7RUFDQSxPQUFBO0VBQ0Esa0JBQUE7RUFFRSxvREFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQUFKOztBQUdFLG9FQUFBOztBQUNBO0VBQ0UsbUJBQUE7QUFBSjs7QUFJRTtFQUNFLFlBQUE7RUFBYyxlQUFBO0VBQ2QsZ0JBQUE7RUFBa0IsaUJBQUE7RUFDbEIsZUFBQTtFQUFpQixzQkFBQTtFQUNqQixXQUFBO0VBQWEsbUNBQUE7RUFDYixpQkFBQTtFQUNBLGVBQUE7QUFHSjs7QUFBRTtFQUNFLGtCQUFBO0VBQW9CLDJCQUFBO0FBSXhCOztBQURFLGlDQUFBOztBQUNBO0VBQ0UsV0FBQTtFQUNBLFdBQUE7RUFDQSxjQUFBO0FBSUo7O0FBREUsb0NBQUE7O0FBQ0E7RUFDRSx1QkFBQTtFQUNBLGlCQUFBO0FBSUo7O0FBRkU7RUFDRSxXQUFBO0VBQ0EsWUFBQTtBQUtKOztBQURFO0VBRUUsb0JBQUE7RUFDQSxnQ0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSx5QkFBQTtBQUdKOztBQURJO0VBQ0UsWUFBQTtFQUNLLFdBQUE7QUFHWDs7QUFDRTtFQUNFLFlBQUE7RUFDQSw0QkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsMkJBQUE7RUFDQSw0QkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtBQUVKOztBQURJO0VBQ0UsY0FBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtBQUdOIiwiZmlsZSI6ImRhc2hib2FyZC5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubG9nb3tcbiAgICB3aWR0aDogMTkwcHg7XG4gICAgLy8gbWFyZ2luLWxlZnQ6IDI1JTtcbiAgICBtYXJnaW4tdG9wOiAxOCU7XG59XG4udmVyc2lvbntcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgY29sb3I6ICNmZmY7XG59XG4uV0hjb2Rle1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBjb2xvcjogZmZmO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLlVzZXJ7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGNvbG9yOiBmZmY7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4ub3B0aW9pbnN7XG4gICAgcGFkZGluZzogMTJweDtcbiAgICBtYXJnaW46IDBweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjb2xvcjogIzM4ODBmZjtcbn1cbi5vcHRpb2luczpob3ZlcntcbiAgICBiYWNrZ3JvdW5kOiAjMzg4MGZmO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICBib3JkZXI6IHNvbGlkIDFweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG4uY2FyZHtcbiAgICBib3JkZXI6IHNvbGlkIDJweDtcbiAgICBwYWRkaW5nOiA1cHg7XG59XG4uaHJ7XG4gICAgYmFja2dyb3VuZDogYmxhY2s7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgYm9yZGVyLXdpZHRoOiAxcHg7XG59XG5cbi8qIFRvb2x0aXAgY29udGFpbmVyICovXG4udG9vbHRpcCB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICBwYWRkaW5nLXRvcDogOHB4O1xuICAgIHBhZGRpbmctYm90dG9tOiA4cHg7XG4gICAgLy8gYm9yZGVyLWJvdHRvbTogMXB4IGRvdHRlZCBibGFjazsgLyogSWYgeW91IHdhbnQgZG90cyB1bmRlciB0aGUgaG92ZXJhYmxlIHRleHQgKi9cbiAgfVxuICBcbiAgLyogVG9vbHRpcCB0ZXh0ICovXG4gIC50b29sdGlwIC50b29sdGlwdGV4dCB7XG4gICAgdmlzaWJpbGl0eTogaGlkZGVuO1xuICAgIHdpZHRoOiAxOTdweDtcbiAgICAvLyBiYWNrZ3JvdW5kLWNvbG9yOiBibGFjaztcbiAgICBjb2xvcjogI2ZmZjtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xuICAgIHBhZGRpbmc6IDVweCAwO1xuICAgIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgIFxuICBib3R0b206IDEwMCU7XG4gIGxlZnQ6IDg4JTtcbiAgbWFyZ2luLWxlZnQ6IC02MHB4O1xuXG4gICAgLyogUG9zaXRpb24gdGhlIHRvb2x0aXAgdGV4dCAtIHNlZSBleGFtcGxlcyBiZWxvdyEgKi9cbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgei1pbmRleDogMTtcbiAgfVxuIFxuIC50b29sdGlwMSAudG9vbHRpcHRleHQxIHtcbiAgICB2aXNpYmlsaXR5OiBoaWRkZW47XG4gICAgd2lkdGg6IDIyMHB4O1xuICAgIC8vIGJhY2tncm91bmQtY29sb3I6IGJsYWNrO1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIHRleHQtYWxpZ246IGxlZnQ7XG4gICAgcGFkZGluZzogNXB4IDA7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgXG4gIGJvdHRvbTogMTAwJTtcbiAgbGVmdDogMDtcbiAgbWFyZ2luLWxlZnQ6IC02MHB4O1xuXG4gICAgLyogUG9zaXRpb24gdGhlIHRvb2x0aXAgdGV4dCAtIHNlZSBleGFtcGxlcyBiZWxvdyEgKi9cbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgei1pbmRleDogMTtcbiAgfVxuIFxuICAvKiBTaG93IHRoZSB0b29sdGlwIHRleHQgd2hlbiB5b3UgbW91c2Ugb3ZlciB0aGUgdG9vbHRpcCBjb250YWluZXIgKi9cbiAgLnRvb2x0aXA6aG92ZXIgLnRvb2x0aXB0ZXh0IHtcbiAgICB2aXNpYmlsaXR5OiB2aXNpYmxlO1xuICB9XG5cblxuICAuYnRuLWdyb3VwIGJ1dHRvbiB7XG4gICAgY29sb3I6IGJsYWNrOyAvKiBXaGl0ZSB0ZXh0ICovXG4gICAgcGFkZGluZzogN3B4IDhweDsgLyogU29tZSBwYWRkaW5nICovXG4gICAgY3Vyc29yOiBwb2ludGVyOyAvKiBQb2ludGVyL2hhbmQgaWNvbiAqL1xuICAgIGZsb2F0OiBsZWZ0OyAvKiBGbG9hdCB0aGUgYnV0dG9ucyBzaWRlIGJ5IHNpZGUgKi9cbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gIH1cbiAgXG4gIC5idG4tZ3JvdXAgYnV0dG9uOm5vdCg6bGFzdC1jaGlsZCkge1xuICAgIGJvcmRlci1yaWdodDogbm9uZTsgLyogUHJldmVudCBkb3VibGUgYm9yZGVycyAqL1xuICB9XG4gIFxuICAvKiBDbGVhciBmbG9hdHMgKGNsZWFyZml4IGhhY2spICovXG4gIC5idG4tZ3JvdXA6YWZ0ZXIge1xuICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgY2xlYXI6IGJvdGg7XG4gICAgZGlzcGxheTogdGFibGU7XG4gIH1cbiAgXG4gIC8qIEFkZCBhIGJhY2tncm91bmQgY29sb3Igb24gaG92ZXIgKi9cbiAgLmJ0bi1ncm91cCBidXR0b246aG92ZXIge1xuICAgIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xuICAgIGJvcmRlcjogc29saWQgMXB4O1xuICB9XG4gIC5pbWdyZXN7XG4gICAgd2lkdGg6IDUwcHg7XG4gICAgaGVpZ2h0OiA1MHB4O1xuICB9XG5cblxuICBpb24tdGFiLWJ1dHRvbiB7XG4gICAgLy8gLS1yaXBwbGUtY29sb3I6IHZhcigtLWlvbi1jb2xvci1tZWRpdW0pO1xuICAgIC0tcmlwcGxlLWNvbG9yOiBibHVlO1xuICAgIC0tYmFja2dyb3VuZDogI2JmMzEzMSAhaW1wb3J0YW50OyAgXG4gICAgaGVpZ2h0OjUwcHg7ICAgIFxuICAgIGZvbnQtc2l6ZTogOXB4O1xuICAgIG1hcmdpbi1sZWZ0OiAwLjVweDtcbiAgICBtYXJnaW4tcmlnaHQ6IDAuNXB4OyAgICBcbiAgICAtLWNvbG9yOiAjZmZmO1xuICAgIC0tY29sb3Itc2VsZWN0ZWQ6ICM0MjhjZmY7XG4gICAgLy8gLS1jb2xvci1zZWxlY3RlZDogdmFyKC0taW9uLWNvbG9yLW1lZGl1bSk7XG4gICAgaW9uLWljb257XG4gICAgICBoZWlnaHQ6IDIwcHg7XG4gICAgICAgICAgIGNvbG9yOiAjZmZmO1xuICAgICAgICAgfVxuICB9XG4gIFxuICBpb24tdGFiLWJ1dHRvbi50YWItc2VsZWN0ZWQge1xuICAgIGhlaWdodDo4MHB4O1xuICAgIC0tYmFja2dyb3VuZDogIzAwMCFpbXBvcnRhbnQ7XG4gICAgbWFyZ2luLWxlZnQ6IDAuNXB4O1xuICAgIG1hcmdpbi1yaWdodDogMC41cHg7IFxuICAgIGhlaWdodDo2MHB4O1xuICAgIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6IDRweDtcbiAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogNHB4OztcbiAgICBmb250LXNpemU6IDlweDtcbiAgICAtLWNvbG9yLXNlbGVjdGVkOiAjNDI4Y2ZmO1xuICAgIGlvbi1pY29ue1xuICAgICAgY29sb3I6ICM0MjhjZmY7XG4gICAgICBoZWlnaHQ6IDIwcHg7XG4gICAgICBmb250LXdlaWdodDpib2xkO1xuICAgIH1cbiAgfVxuICAiXX0= */");

/***/ }),

/***/ 26997:
/*!************************************************************!*\
  !*** ./src/app/tabscomponent/tabscomponent.component.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("ion-tab-button {\n  --ripple-color: blue;\n  height: 50px;\n  font-size: 16px;\n  margin-left: 0.5px;\n  margin-right: 0.5px;\n  --color-selected: #428cff;\n}\nion-tab-button ion-icon {\n  height: 20px;\n  color: #fff;\n}\nion-tab-button.tab-selected {\n  height: 80px;\n  --background: #000!important;\n  margin-left: 0.5px;\n  margin-right: 0.5px;\n  height: 60px;\n  border-top-left-radius: 4px;\n  border-top-right-radius: 4px;\n  font-size: 9px;\n  --color-selected: #428cff;\n}\nion-tab-button.tab-selected ion-icon {\n  color: #428cff;\n  height: 20px;\n  font-weight: bold;\n}\n.overlay {\n  --background: blue !important;\n  --color: #fff;\n}\n.overlay1 {\n  --background: #fff!important;\n  --color: #000;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRhYnNjb21wb25lbnQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7RUFFSSxvQkFBQTtFQUVBLFlBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUVBLHlCQUFBO0FBTEo7QUFPSTtFQUNFLFlBQUE7RUFDSyxXQUFBO0FBTFg7QUFTRTtFQUNFLFlBQUE7RUFDQSw0QkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsMkJBQUE7RUFDQSw0QkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtBQU5KO0FBT0k7RUFDRSxjQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0FBTE47QUFRRTtFQUNFLDZCQUFBO0VBQ0EsYUFBQTtBQUxKO0FBT0U7RUFFRyw0QkFBQTtFQUNKLGFBQUE7QUFMRCIsImZpbGUiOiJ0YWJzY29tcG9uZW50LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG5cbiBcbmlvbi10YWItYnV0dG9uIHtcbiAgICAvLyAtLXJpcHBsZS1jb2xvcjogdmFyKC0taW9uLWNvbG9yLW1lZGl1bSk7XG4gICAgLS1yaXBwbGUtY29sb3I6IGJsdWU7XG4gICAgLy8gLS1iYWNrZ3JvdW5kOiAjYmYzMTMxICFpbXBvcnRhbnQ7ICBcbiAgICBoZWlnaHQ6NTBweDsgICAgXG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIG1hcmdpbi1sZWZ0OiAwLjVweDtcbiAgICBtYXJnaW4tcmlnaHQ6IDAuNXB4OyAgICBcbiAgXG4gICAgLS1jb2xvci1zZWxlY3RlZDogIzQyOGNmZjtcbiAgICAvLyAtLWNvbG9yLXNlbGVjdGVkOiB2YXIoLS1pb24tY29sb3ItbWVkaXVtKTtcbiAgICBpb24taWNvbntcbiAgICAgIGhlaWdodDogMjBweDtcbiAgICAgICAgICAgY29sb3I6ICNmZmY7XG4gICAgICAgICB9XG4gIH1cbiAgXG4gIGlvbi10YWItYnV0dG9uLnRhYi1zZWxlY3RlZCB7XG4gICAgaGVpZ2h0OjgwcHg7XG4gICAgLS1iYWNrZ3JvdW5kOiAjMDAwIWltcG9ydGFudDtcbiAgICBtYXJnaW4tbGVmdDogMC41cHg7XG4gICAgbWFyZ2luLXJpZ2h0OiAwLjVweDsgXG4gICAgaGVpZ2h0OjYwcHg7XG4gICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNHB4O1xuICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiA0cHg7O1xuICAgIGZvbnQtc2l6ZTogOXB4O1xuICAgIC0tY29sb3Itc2VsZWN0ZWQ6ICM0MjhjZmY7XG4gICAgaW9uLWljb257XG4gICAgICBjb2xvcjogIzQyOGNmZjtcbiAgICAgIGhlaWdodDogMjBweDtcbiAgICAgIGZvbnQtd2VpZ2h0OmJvbGQ7XG4gICAgfVxuICB9XG4gIC5vdmVybGF5e1xuICAgIC0tYmFja2dyb3VuZDogYmx1ZSAhaW1wb3J0YW50O1xuICAgIC0tY29sb3I6ICNmZmY7XG4gIH1cbiAgLm92ZXJsYXkxe1xuICAgICBcbiAgICAgLS1iYWNrZ3JvdW5kOiAjZmZmIWltcG9ydGFudDsgXG4gLS1jb2xvcjogIzAwMDtcbiAgfSBcbiJdfQ== */");

/***/ }),

/***/ 52836:
/*!*************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/dashboard/dashboard.page.html ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n\n<ion-content>\n<div class=\"ion-text-center bgAuth\">\n<img src=\"../../assets/images/logo_big.png\" class=\"logo\"/>\n<!-- <h6 class=\"version\">Ver:2-3-1-1</h6> -->\n<h6 class=\"version\">Version:3.0.0</h6>\n<h3 class=\"WHcode\">W.H.:{{this.code}}</h3>\n<h4 class=\"User\">User:{{this.username}}</h4> \n</div>\n       <ion-row style=\"border-top: 1px solid #ccc;text-align: center;font-size: 42px;position: fixed;\n       bottom: 55px;width:100%\"> \n        <ion-col (click)=\"btnlogo1()\"><img class=\"imgres\" src=\"../../assets/images/clipboard-image .png\" ></ion-col>\n        <ion-col (click)=\"btnlogo2()\"><img class=\"imgres\" src=\"../../assets/images/statistics.jpg\"></ion-col>\n        <ion-col (click)=\"btnlogo3()\"><img class=\"imgres\" src=\"../../assets/images/inventory.png\"></ion-col>\n        <ion-col (click)=\"btnlogo4()\"><img class=\"imgres\" src=\"../../assets/images/tools.png\"></ion-col>\n        <!-- <ion-col (click)=\"btnlogo5()\"><img class=\"imgres\" src=\"../../assets/images/backup.png\"></ion-col> -->\n        <ion-col (click)=\"btnlogo6()\"><img class=\"imgres\" src=\"../../assets/images/uploadcloud.png\"></ion-col>\n        </ion-row>  \n       \n</ion-content> \n<ion-footer style=\"height:58px;\">\n    <app-tabscomponent></app-tabscomponent>\n</ion-footer>");

/***/ }),

/***/ 25929:
/*!**************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/tabscomponent/tabscomponent.component.html ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (" \n<ion-tabs>\n  <ion-tab-bar slot=\"bottom\"> \n    <ion-tab-button (click)=\"presentPopover('Masters')\" [ngClass]=\"(this.colorName=='Masters')?'overlay1':'overlay'\" >\n       <ion-label>Masters</ion-label>\n    </ion-tab-button>\n    <ion-tab-button (click)=\"presentPopover('Transactions')\" [ngClass]=\"(this.colorName=='Transactions')?'overlay1':'overlay'\" >\n       <ion-label>Transactions</ion-label>\n    </ion-tab-button>\n    <ion-tab-button (click)=\"presentPopover('Reports')\" [ngClass]=\"(this.colorName=='Reports')?'overlay1':'overlay'\">\n       <ion-label>Reports</ion-label>\n    </ion-tab-button>\n    <!-- <ion-tab-button (click)=\"permissions()\" [ngClass]=\"(this.colorName=='Permissions')?'overlay1':'overlay'\">\n       <ion-label>Access</ion-label>\n    </ion-tab-button> -->\n  </ion-tab-bar>\n\n</ion-tabs>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_dashboard_module_ts.js.map