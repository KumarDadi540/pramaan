(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_warehouses_warehouse-selection_warehouse-selection_module_ts"],{

/***/ 73593:
/*!**************************************************************************************!*\
  !*** ./src/app/warehouses/warehouse-selection/warehouse-selection-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WarehouseSelectionPageRoutingModule": () => (/* binding */ WarehouseSelectionPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _warehouse_selection_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./warehouse-selection.page */ 58185);




const routes = [
    {
        path: '',
        component: _warehouse_selection_page__WEBPACK_IMPORTED_MODULE_0__.WarehouseSelectionPage
    }
];
let WarehouseSelectionPageRoutingModule = class WarehouseSelectionPageRoutingModule {
};
WarehouseSelectionPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], WarehouseSelectionPageRoutingModule);



/***/ }),

/***/ 53441:
/*!******************************************************************************!*\
  !*** ./src/app/warehouses/warehouse-selection/warehouse-selection.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WarehouseSelectionPageModule": () => (/* binding */ WarehouseSelectionPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _warehouse_selection_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./warehouse-selection-routing.module */ 73593);
/* harmony import */ var _warehouse_selection_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./warehouse-selection.page */ 58185);







let WarehouseSelectionPageModule = class WarehouseSelectionPageModule {
};
WarehouseSelectionPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _warehouse_selection_routing_module__WEBPACK_IMPORTED_MODULE_0__.WarehouseSelectionPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_warehouse_selection_page__WEBPACK_IMPORTED_MODULE_1__.WarehouseSelectionPage]
    })
], WarehouseSelectionPageModule);



/***/ }),

/***/ 58185:
/*!****************************************************************************!*\
  !*** ./src/app/warehouses/warehouse-selection/warehouse-selection.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WarehouseSelectionPage": () => (/* binding */ WarehouseSelectionPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_warehouse_selection_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./warehouse-selection.page.html */ 56754);
/* harmony import */ var _warehouse_selection_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./warehouse-selection.page.scss */ 6078);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _alerts_create_warehouse_alert_create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../alerts/create-warehouse-alert/create-warehouse-alert.page */ 9553);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);








let WarehouseSelectionPage = class WarehouseSelectionPage {
    constructor(sqlservice, router, modal, alertController) {
        this.sqlservice = sqlservice;
        this.router = router;
        this.modal = modal;
        this.alertController = alertController;
        this.errorMsg = '';
        this.warehousedetails = [];
        this.warehousedisplaydetails = [];
    }
    ngOnInit() {
    }
    newWarehouse() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__awaiter)(this, void 0, void 0, function* () {
            const newWH = yield this.modal.create({
                component: _alerts_create_warehouse_alert_create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_2__.CreateWarehouseAlertPage,
                cssClass: 'createWHAlert' //'my-custom-class'
            });
            let dataReturned;
            //ondismiss parent page refresh  
            newWH.onDidDismiss().then((modalData) => {
                this.ionViewWillEnter();
            });
            return yield newWH.present();
        });
    }
    btnClick() {
        this.warehouse1 = JSON.parse(localStorage.getItem('warehouse'));
        if (this.warehouse1 == "" || this.warehouse1 == null || this.warehouse1 == undefined) {
            alert("Please Select WareHouse.");
        }
        else {
            console.log(this.warehouse.length);
            console.log(this.warehouse);
            // localStorage.setItem('warehouse',JSON.stringify(this.warehouse))
            this.router.navigateByUrl('/login-warehouse', { replaceUrl: true });
        }
    }
    ionViewWillEnter() {
        localStorage.removeItem('warehouse');
        this.sqlservice.getallcompaniesdeatils().then((res) => {
            console.log(res);
            if (res.rows.length == "0") {
                this.warehousedetails = [];
            }
            else {
                this.warehousedetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.warehousedetails.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.warehousedisplaydetails = this.warehousedetails;
                    }
                }
            }
        });
    }
    selectwarehouse(details) {
        this.warehouse = details;
        localStorage.setItem('warehouse', JSON.stringify(this.warehouse));
        this.router.navigateByUrl('/login-warehouse', { replaceUrl: true });
        // this.warehousedisplaydetails.map(e=>{    
        //   if(e.Wid==details.Wid){
        //     // alert("true");
        //      if(e.selected==true){
        //       e.selected=false; 
        //       this.warehouse="";
        //     }
        //     else{ 
        //       e.selected=true; 
        //       this.warehouse=e;
        //       console.log(this.warehouse);
        //       localStorage.setItem('warehouse',JSON.stringify(this.warehouse))
        //     }
        //   }
        //   else{ 
        //     e.selected=false; 
        //     this.warehouse="";
        //   }
        // })
    }
    btnExt() {
        // this.sqlservice.destoryDatabase();
        // setTimeout(() => {
        //    this.sqlservice.createDatabase();
        // }, 1000);   
        this.presentAlertConfirm();
    }
    presentAlertConfirm() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Quit?',
                buttons: [
                    {
                        text: 'Cancel',
                        role: 'cancel',
                        cssClass: 'secondary',
                        handler: (blah) => {
                            console.log('Confirm Cancel: blah');
                        }
                    },
                    {
                        text: 'Okay',
                        handler: () => {
                            navigator['app'].exitApp();
                        }
                    }
                ]
            });
            yield alert.present();
        });
    }
};
WarehouseSelectionPage.ctorParameters = () => [
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController }
];
WarehouseSelectionPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-warehouse-selection',
        template: _raw_loader_warehouse_selection_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_warehouse_selection_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], WarehouseSelectionPage);



/***/ }),

/***/ 6078:
/*!******************************************************************************!*\
  !*** ./src/app/warehouses/warehouse-selection/warehouse-selection.page.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".odd {\n  --background: #fff;\n}\n\n.even {\n  --background: #d7d8da;\n}\n\n.backgroundbtncolor {\n  color: #037530;\n  --background: lightblue;\n}\n\n.warehouseTitle {\n  font-size: 30px;\n  float: right;\n  font-weight: bold;\n  color: blue;\n}\n\n.width {\n  width: -webkit-fill-available;\n}\n\n.tableHeading {\n  text-align: center;\n  font-weight: bold;\n  background: lightseagreen;\n}\n\n.tablecols {\n  border: solid 1px black;\n}\n\n.tableData {\n  text-align: center;\n}\n\n.codestyle {\n  width: 100%;\n}\n\n.footercols {\n  --background: blue;\n  font-weight: bold;\n  text-transform: none;\n}\n\n.errorMsg {\n  text-align: center;\n  color: red;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndhcmVob3VzZS1zZWxlY3Rpb24ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVBO0VBQ0ksa0JBQUE7QUFESjs7QUFHQTtFQUNJLHFCQUFBO0FBQUo7O0FBRUE7RUFDSSxjQUFBO0VBQ0EsdUJBQUE7QUFDSjs7QUF1SUE7RUFDSSxlQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0EsV0FBQTtBQXBJSjs7QUFzSUE7RUFDRSw2QkFBQTtBQW5JRjs7QUFxSUE7RUFDSSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EseUJBQUE7QUFsSUo7O0FBb0lBO0VBQ0ksdUJBQUE7QUFqSUo7O0FBbUlBO0VBQ0ksa0JBQUE7QUFoSUo7O0FBa0lBO0VBQ0ksV0FBQTtBQS9ISjs7QUFpSUE7RUFDSSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7QUE5SEo7O0FBbUlFO0VBQ0Usa0JBQUE7RUFDQSxVQUFBO0FBaElKIiwiZmlsZSI6IndhcmVob3VzZS1zZWxlY3Rpb24ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG5cbi5vZGR7XG4gICAgLS1iYWNrZ3JvdW5kOiAjZmZmO1xufVxuLmV2ZW57XG4gICAgLS1iYWNrZ3JvdW5kOiAjZDdkOGRhO1xufVxuLmJhY2tncm91bmRidG5jb2xvcntcbiAgICBjb2xvcjogIzAzNzUzMDtcbiAgICAtLWJhY2tncm91bmQ6IGxpZ2h0Ymx1ZTtcbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4ud2FyZWhvdXNlVGl0bGV7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZsb2F0OiByaWdodDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjb2xvcjogYmx1ZTtcbn1cbi53aWR0aHtcbiAgd2lkdGg6IC13ZWJraXQtZmlsbC1hdmFpbGFibGU7XG59XG4udGFibGVIZWFkaW5ne1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBiYWNrZ3JvdW5kOiBsaWdodHNlYWdyZWVuO1xufVxuLnRhYmxlY29sc3tcbiAgICBib3JkZXI6IHNvbGlkIDFweCBibGFjaztcbn1cbi50YWJsZURhdGF7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuLmNvZGVzdHlsZXtcbiAgICB3aWR0aDogMTAwJTtcbn1cbi5mb290ZXJjb2xze1xuICAgIC0tYmFja2dyb3VuZDogYmx1ZTtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICB0ZXh0LXRyYW5zZm9ybTogbm9uZTtcbn1cblxuIFxuXG4gIC5lcnJvck1zZ3tcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgY29sb3I6IHJlZDtcbiAgfSJdfQ== */");

/***/ }),

/***/ 56754:
/*!********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/warehouses/warehouse-selection/warehouse-selection.page.html ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n\n<ion-header>\n  <ion-toolbar>\n    <span>\n    <img src=\"../../assets/images/logo_big.png\" style=\"width: 85px;\"/>\n    <h4 class=\"warehouseTitle\">Warehouses</h4>\n  </span>\n  </ion-toolbar>\n  <ion-row class=\"ionrowborder\">\n    <ion-col size=\"8\">Warehouse</ion-col>\n    <ion-col size=\"4\" class=\"ioncolborderleft\">Code</ion-col>\n  </ion-row>\n</ion-header>\n<ion-content> \n  \n        <ion-item-sliding *ngFor = \"let details of warehousedisplaydetails;let even = even; let odd = odd\"  [ngClass]=\"{ odd: odd, even: even }\">\n          <ion-item style=\"width:100%;\" [ngClass]=\"{ odd: odd, even: even }\">\n         <ion-row style=\"width:100%;\">\n          <ion-col size=\"8\" class=\"ioncolborderleft\">{{details.WHName}}</ion-col>\n          <ion-col size=\"4\">{{details.Wid}}</ion-col>\n         </ion-row>\n          </ion-item>\n          <ion-item-options>\n            <button class=\"backgroundbtncolor\" (click)=\"selectwarehouse(details)\">\n              <ion-icon name=\"arrow-forward\"></ion-icon> Select</button>\n          </ion-item-options>\n        </ion-item-sliding>\n       \n</ion-content>\n<ion-footer>\n  <div class=\"btn-group\" style=\"float: left;\">\n    <ion-button class=\"iongreenbutton\" (click)=\"newWarehouse()\">\n      <ion-icon name=\"pencil-outline\"></ion-icon>\n      \n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExt()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n    </ion-button>\n  </div> \n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_warehouses_warehouse-selection_warehouse-selection_module_ts.js.map