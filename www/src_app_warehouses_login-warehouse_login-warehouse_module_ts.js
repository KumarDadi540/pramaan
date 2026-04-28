(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_warehouses_login-warehouse_login-warehouse_module_ts"],{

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

/***/ 29888:
/*!******************************************************************************!*\
  !*** ./src/app/warehouses/login-warehouse/login-warehouse-routing.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginWarehousePageRoutingModule": () => (/* binding */ LoginWarehousePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _login_warehouse_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login-warehouse.page */ 19196);




const routes = [
    {
        path: '',
        component: _login_warehouse_page__WEBPACK_IMPORTED_MODULE_0__.LoginWarehousePage
    }
];
let LoginWarehousePageRoutingModule = class LoginWarehousePageRoutingModule {
};
LoginWarehousePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], LoginWarehousePageRoutingModule);



/***/ }),

/***/ 10051:
/*!**********************************************************************!*\
  !*** ./src/app/warehouses/login-warehouse/login-warehouse.module.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginWarehousePageModule": () => (/* binding */ LoginWarehousePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _login_warehouse_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login-warehouse-routing.module */ 29888);
/* harmony import */ var _login_warehouse_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login-warehouse.page */ 19196);







let LoginWarehousePageModule = class LoginWarehousePageModule {
};
LoginWarehousePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _login_warehouse_routing_module__WEBPACK_IMPORTED_MODULE_0__.LoginWarehousePageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_login_warehouse_page__WEBPACK_IMPORTED_MODULE_1__.LoginWarehousePage]
    })
], LoginWarehousePageModule);



/***/ }),

/***/ 19196:
/*!********************************************************************!*\
  !*** ./src/app/warehouses/login-warehouse/login-warehouse.page.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginWarehousePage": () => (/* binding */ LoginWarehousePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_login_warehouse_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./login-warehouse.page.html */ 31285);
/* harmony import */ var _login_warehouse_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login-warehouse.page.scss */ 24445);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let LoginWarehousePage = class LoginWarehousePage {
    constructor(router, sqlservice, formBuilder, loadingservice) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.formBuilder = formBuilder;
        this.loadingservice = loadingservice;
        this.logindata = [];
        this.validation_messages = {
            'username': [
                { type: 'pattern', message: 'UserName allows only  upper and lower case letters.' }
            ],
        };
        this.loginForm = this.formBuilder.group({
            username: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern('[a-zA-Z ]*'), _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required])],
            password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
        });
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        this.warehouse = JSON.parse(localStorage.getItem('warehouse'));
        this.code = this.warehouse.Wid;
    }
    btnLogin() {
        this.loadingservice.present();
        console.log(this.loginForm.value);
        this.isSubmitted = true;
        if (this.loginForm.valid) {
            // this.router.navigate(['/dashboard']);
            this.sqlservice.getUsers(this.loginForm.value.username, this.loginForm.value.password).then((res) => {
                console.log(res);
                console.log(res.rows);
                console.log(res.rows.length);
                if (res.rows.length == "0") {
                    this.loadingservice.dismiss();
                    alert("user not found/Invailed User Name.");
                }
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(i);
                    console.log(res.rows.item(i));
                    console.log(res.rows.item(i).UserName);
                    let data = {
                        UserName: res.rows.item(i).UserName,
                        UserId: res.rows.item(i).UserId,
                        IsActive: res.rows.item(i).IsActive,
                        UserCreatedDate: res.rows.item(i).UserCreatedDate,
                        UserType: res.rows.item(i).UserType,
                        PInBound: res.rows.item(i).PInBound,
                        PPallet: res.rows.item(i).PPallet,
                        POutBound: res.rows.item(i).POutBound,
                        PSU: res.rows.item(i).PSU,
                        PSA: res.rows.item(i).PSA,
                        PP: res.rows.item(i).PP,
                        PPB: res.rows.item(i).PPB,
                        PRET: res.rows.item(i).PRET,
                        ManagerId: res.rows.item(i).ManagerId,
                    };
                    console.log(data, "data");
                    this.logindata = [];
                    this.logindata.push(data);
                    console.log(this.logindata);
                    if (res.rows.length == (i + 1)) {
                        this.loadingservice.dismiss();
                        localStorage.setItem("warehouselogin", "Yes");
                        localStorage.setItem("warehouseloginDetails", JSON.stringify(data));
                        // this.router.navigate(['/dashboard']);
                        localStorage.setItem("Login", JSON.stringify("Yes"));
                        this.router.navigateByUrl('/dashboard', { replaceUrl: true });
                    }
                }
                // this.router.navigate(['/dashboard']);
            });
        }
        else {
            // alert("Please enter Details");
            this.loadingservice.dismiss();
            return false;
        }
    }
    btnExit() {
        this.router.navigate(['/warehouse-selection']);
    }
    get errorControl() {
        return this.loginForm.controls;
    }
    setInputFocus(ev) {
        console.log("focus");
        // this.content.scrollToTop(300);
    }
};
LoginWarehousePage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__.LoadercontrollerService }
];
LoginWarehousePage.propDecorators = {
    content: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.ViewChild, args: [_ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent,] }]
};
LoginWarehousePage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-login-warehouse',
        template: _raw_loader_login_warehouse_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_login_warehouse_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], LoginWarehousePage);



/***/ }),

/***/ 24445:
/*!**********************************************************************!*\
  !*** ./src/app/warehouses/login-warehouse/login-warehouse.page.scss ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".WHcode {\n  text-align: center;\n  font-weight: bold;\n  color: #fff;\n}\n\n.width {\n  width: -webkit-fill-available;\n  height: 40px;\n}\n\n.texttranform {\n  text-transform: none;\n  color: white;\n  width: 32%;\n}\n\n.btnalign {\n  text-align: center;\n}\n\n.version {\n  text-align: center;\n  margin: 0%;\n}\n\n.width90 {\n  width: 90%;\n  margin-left: 5%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxvZ2luLXdhcmVob3VzZS5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0E7RUFDSSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsV0FBQTtBQUFKOztBQUVBO0VBQ0ksNkJBQUE7RUFDQSxZQUFBO0FBQ0o7O0FBRUE7RUFDSSxvQkFBQTtFQUNBLFlBQUE7RUFDQSxVQUFBO0FBQ0o7O0FBR0E7RUFDSSxrQkFBQTtBQUFKOztBQUlBO0VBQ0ksa0JBQUE7RUFDQSxVQUFBO0FBREo7O0FBR0E7RUFDSSxVQUFBO0VBQ0EsZUFBQTtBQUFKIiwiZmlsZSI6ImxvZ2luLXdhcmVob3VzZS5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi5XSGNvZGV7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGNvbG9yOiAjZmZmO1xufVxuLndpZHRoe1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIGhlaWdodDo0MHB4O1xufVxuXG4udGV4dHRyYW5mb3Jte1xuICAgIHRleHQtdHJhbnNmb3JtOiBub25lO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICB3aWR0aDogMzIlO1xuICAgIC8vIGJvcmRlcjogc29saWQgMXB4IGJsYWNrO1xuICAgIC8vIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLmJ0bmFsaWdue1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBcbn1cblxuLnZlcnNpb257XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIG1hcmdpbjogMCVcbn1cbi53aWR0aDkwe1xuICAgIHdpZHRoOiA5MCU7XG4gICAgbWFyZ2luLWxlZnQ6IDUlO1xufVxuaW9uLWNvbnRlbnQge1xuICAgIC8vIC0tb2Zmc2V0LXRvcDogMCAhaW1wb3J0YW50O1xufVxuLmJ0bndpZHRoe1xuICAgIC8vIHdpZHRoOjIwJTtcbn0iXX0= */");

/***/ }),

/***/ 31285:
/*!************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/warehouses/login-warehouse/login-warehouse.page.html ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n<ion-content #content>\n  <div class=\"bgAuth\">\n  <ion-row>\n    <ion-col>\n      <img src=\"../../assets/images/logo_big.png\" style=\"width: 151px;\"/>\n    </ion-col>\n    <ion-col>\n      <h2 class=\"title\">Supply Chain Management</h2>\n    </ion-col>\n  </ion-row>\n<h1 class=\"WHcode\">{{this.code}}</h1>\n<form  [formGroup]=\"loginForm\">\n      <ion-row>\n        <ion-col size=\"12\"> \n          <p class=\"loginPara\">User Name  </p>\n        </ion-col>\n       \n      </ion-row>\n      <div  class=\"widthoflogin\"> \n          <input type=\"text\"  formControlName=\"username\" class=\"width border-radius\" > \n      </div>\n      <div class=\"ion-text-left errormsg\" *ngIf=\"loginForm.get('username').hasError('pattern') && loginForm.get('username').touched\">\n        <p style=\"color:red;\"> User Name allows only lower/upper case letters.</p>\n      </div> \n      <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.username.errors?.required\">\n        Please Enter User Name.\n      </div>\n      <ion-row>\n        <ion-col  size=\"12\"> \n          <p class=\"loginPara\">Password  </p>\n        </ion-col>\n       \n      </ion-row>\n<div  class=\"widthoflogin\"> \n    <input type=\"password\"  (focus)=\"setInputFocus($event)\" formControlName=\"password\"  (keyup.enter)=\"btnLogin()\" class=\"width border-radius\" > \n  </div>\n      <div class=\"ion-text-left errormsg\" *ngIf=\"isSubmitted && errorControl.password.errors?.required\">\n      Please Enter Password.\n      </div>\n   \n      <p class=\"btnalign\">\n    <ion-button  class=\"iongreenbutton btnwidth\" (click)=\"btnLogin()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>      \n        <!-- Login -->\n    </ion-button>\n    <ion-button  class=\"ionredbutton btnwidth\" (click)=\"btnExit()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n      <!-- Exit -->\n    </ion-button>\n  </p>\n</form>\n\n<div class=\"bottominputlogin\"> \n  <div class=\"footertitle\">\n   <h6 class=\"version\">Version:1.0.0</h6>\n   <h5 style=\"margin-top: 0px;\n   margin-bottom: 0px;\">Powered by Pranathi</h5>\n  </div>\n</div>\n</div>\n</ion-content>\n<!-- <ion-footer>\n  <h6 class=\"version\">Version:1.0.0</h6>\n  <h5 class=\"footertitle\">Powered by Pranathi</h5>\n</ion-footer> -->\n");

/***/ })

}]);
//# sourceMappingURL=src_app_warehouses_login-warehouse_login-warehouse_module_ts.js.map