(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["common"],{

/***/ 68225:
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/button-active-d4bd4f74.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ createButtonActiveGesture)
/* harmony export */ });
/* harmony import */ var _index_7a8b7a1c_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index-7a8b7a1c.js */ 23150);
/* harmony import */ var _haptic_27b3f981_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./haptic-27b3f981.js */ 52954);
/* harmony import */ var _index_34cb2743_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index-34cb2743.js */ 39461);




const createButtonActiveGesture = (el, isButton) => {
  let currentTouchedButton;
  let initialTouchedButton;
  const activateButtonAtPoint = (x, y, hapticFeedbackFn) => {
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.elementFromPoint(x, y);
    if (!target || !isButton(target)) {
      clearActiveButton();
      return;
    }
    if (target !== currentTouchedButton) {
      clearActiveButton();
      setActiveButton(target, hapticFeedbackFn);
    }
  };
  const setActiveButton = (button, hapticFeedbackFn) => {
    currentTouchedButton = button;
    if (!initialTouchedButton) {
      initialTouchedButton = currentTouchedButton;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_7a8b7a1c_js__WEBPACK_IMPORTED_MODULE_0__.c)(() => buttonToModify.classList.add('ion-activated'));
    hapticFeedbackFn();
  };
  const clearActiveButton = (dispatchClick = false) => {
    if (!currentTouchedButton) {
      return;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_7a8b7a1c_js__WEBPACK_IMPORTED_MODULE_0__.c)(() => buttonToModify.classList.remove('ion-activated'));
    /**
     * Clicking on one button, but releasing on another button
     * does not dispatch a click event in browsers, so we
     * need to do it manually here. Some browsers will
     * dispatch a click if clicking on one button, dragging over
     * another button, and releasing on the original button. In that
     * case, we need to make sure we do not cause a double click there.
     */
    if (dispatchClick && initialTouchedButton !== currentTouchedButton) {
      currentTouchedButton.click();
    }
    currentTouchedButton = undefined;
  };
  return (0,_index_34cb2743_js__WEBPACK_IMPORTED_MODULE_2__.createGesture)({
    el,
    gestureName: 'buttonActiveDrag',
    threshold: 0,
    onStart: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_27b3f981_js__WEBPACK_IMPORTED_MODULE_1__.a),
    onMove: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_27b3f981_js__WEBPACK_IMPORTED_MODULE_1__.b),
    onEnd: () => {
      clearActiveButton(true);
      (0,_haptic_27b3f981_js__WEBPACK_IMPORTED_MODULE_1__.h)();
      initialTouchedButton = undefined;
    }
  });
};




/***/ }),

/***/ 77330:
/*!**************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/framework-delegate-4392cd63.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ attachComponent),
/* harmony export */   "d": () => (/* binding */ detachComponent)
/* harmony export */ });
/* harmony import */ var _helpers_dd7e4b7b_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers-dd7e4b7b.js */ 52377);


const attachComponent = async (delegate, container, component, cssClasses, componentProps) => {
  if (delegate) {
    return delegate.attachViewToDom(container, component, componentProps, cssClasses);
  }
  if (typeof component !== 'string' && !(component instanceof HTMLElement)) {
    throw new Error('framework delegate is missing');
  }
  const el = (typeof component === 'string')
    ? container.ownerDocument && container.ownerDocument.createElement(component)
    : component;
  if (cssClasses) {
    cssClasses.forEach(c => el.classList.add(c));
  }
  if (componentProps) {
    Object.assign(el, componentProps);
  }
  container.appendChild(el);
  await new Promise(resolve => (0,_helpers_dd7e4b7b_js__WEBPACK_IMPORTED_MODULE_0__.c)(el, resolve));
  return el;
};
const detachComponent = (delegate, element) => {
  if (element) {
    if (delegate) {
      const container = element.parentElement;
      return delegate.removeViewFromDom(container, element);
    }
    element.remove();
  }
  return Promise.resolve();
};




/***/ }),

/***/ 52954:
/*!**************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/haptic-27b3f981.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ hapticSelectionStart),
/* harmony export */   "b": () => (/* binding */ hapticSelectionChanged),
/* harmony export */   "c": () => (/* binding */ hapticSelection),
/* harmony export */   "d": () => (/* binding */ hapticImpact),
/* harmony export */   "h": () => (/* binding */ hapticSelectionEnd)
/* harmony export */ });
const HapticEngine = {
  getEngine() {
    const win = window;
    return (win.TapticEngine) || (win.Capacitor && win.Capacitor.isPluginAvailable('Haptics') && win.Capacitor.Plugins.Haptics);
  },
  available() {
    return !!this.getEngine();
  },
  isCordova() {
    return !!window.TapticEngine;
  },
  isCapacitor() {
    const win = window;
    return !!win.Capacitor;
  },
  impact(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    const style = this.isCapacitor() ? options.style.toUpperCase() : options.style;
    engine.impact({ style });
  },
  notification(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    const style = this.isCapacitor() ? options.style.toUpperCase() : options.style;
    engine.notification({ style });
  },
  selection() {
    this.impact({ style: 'light' });
  },
  selectionStart() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionStart();
    }
    else {
      engine.gestureSelectionStart();
    }
  },
  selectionChanged() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionChanged();
    }
    else {
      engine.gestureSelectionChanged();
    }
  },
  selectionEnd() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionEnd();
    }
    else {
      engine.gestureSelectionEnd();
    }
  }
};
/**
 * Trigger a selection changed haptic event. Good for one-time events
 * (not for gestures)
 */
const hapticSelection = () => {
  HapticEngine.selection();
};
/**
 * Tell the haptic engine that a gesture for a selection change is starting.
 */
const hapticSelectionStart = () => {
  HapticEngine.selectionStart();
};
/**
 * Tell the haptic engine that a selection changed during a gesture.
 */
const hapticSelectionChanged = () => {
  HapticEngine.selectionChanged();
};
/**
 * Tell the haptic engine we are done with a gesture. This needs to be
 * called lest resources are not properly recycled.
 */
const hapticSelectionEnd = () => {
  HapticEngine.selectionEnd();
};
/**
 * Use this to indicate success/failure/warning to the user.
 * options should be of the type `{ style: 'light' }` (or `medium`/`heavy`)
 */
const hapticImpact = (options) => {
  HapticEngine.impact(options);
};




/***/ }),

/***/ 60408:
/*!***********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/spinner-configs-cd7845af.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "S": () => (/* binding */ SPINNERS)
/* harmony export */ });
const spinners = {
  'bubbles': {
    dur: 1000,
    circles: 9,
    fn: (dur, index, total) => {
      const animationDelay = `${(dur * index / total) - dur}ms`;
      const angle = 2 * Math.PI * index / total;
      return {
        r: 5,
        style: {
          'top': `${9 * Math.sin(angle)}px`,
          'left': `${9 * Math.cos(angle)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'circles': {
    dur: 1000,
    circles: 8,
    fn: (dur, index, total) => {
      const step = index / total;
      const animationDelay = `${(dur * step) - dur}ms`;
      const angle = 2 * Math.PI * step;
      return {
        r: 5,
        style: {
          'top': `${9 * Math.sin(angle)}px`,
          'left': `${9 * Math.cos(angle)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'circular': {
    dur: 1400,
    elmDuration: true,
    circles: 1,
    fn: () => {
      return {
        r: 20,
        cx: 48,
        cy: 48,
        fill: 'none',
        viewBox: '24 24 48 48',
        transform: 'translate(0,0)',
        style: {}
      };
    }
  },
  'crescent': {
    dur: 750,
    circles: 1,
    fn: () => {
      return {
        r: 26,
        style: {}
      };
    }
  },
  'dots': {
    dur: 750,
    circles: 3,
    fn: (_, index) => {
      const animationDelay = -(110 * index) + 'ms';
      return {
        r: 6,
        style: {
          'left': `${9 - (9 * index)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 17,
        y2: 29,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines-small': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 12,
        y2: 20,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  }
};
const SPINNERS = spinners;




/***/ }),

/***/ 61269:
/*!*************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/theme-ff3fc52f.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ createColorClasses),
/* harmony export */   "g": () => (/* binding */ getClassMap),
/* harmony export */   "h": () => (/* binding */ hostContext),
/* harmony export */   "o": () => (/* binding */ openURL)
/* harmony export */ });
const hostContext = (selector, el) => {
  return el.closest(selector) !== null;
};
/**
 * Create the mode and color classes for the component based on the classes passed in
 */
const createColorClasses = (color, cssClassMap) => {
  return (typeof color === 'string' && color.length > 0) ? Object.assign({ 'ion-color': true, [`ion-color-${color}`]: true }, cssClassMap) : cssClassMap;
};
const getClassList = (classes) => {
  if (classes !== undefined) {
    const array = Array.isArray(classes) ? classes : classes.split(' ');
    return array
      .filter(c => c != null)
      .map(c => c.trim())
      .filter(c => c !== '');
  }
  return [];
};
const getClassMap = (classes) => {
  const map = {};
  getClassList(classes).forEach(c => map[c] = true);
  return map;
};
const SCHEME = /^[a-z][a-z0-9+\-.]*:/;
const openURL = async (url, ev, direction, animation) => {
  if (url != null && url[0] !== '#' && !SCHEME.test(url)) {
    const router = document.querySelector('ion-router');
    if (router) {
      if (ev != null) {
        ev.preventDefault();
      }
      return router.push(url, direction, animation);
    }
  }
  return false;
};




/***/ }),

/***/ 70874:
/*!*********************************************************!*\
  !*** ./src/app/masters/editproduct/editproduct.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EditproductPage": () => (/* binding */ EditproductPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_editproduct_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./editproduct.page.html */ 18430);
/* harmony import */ var _editproduct_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editproduct.page.scss */ 83216);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);







let EditproductPage = class EditproductPage {
    constructor(formBuilder, sqlservice, modal, Modal) {
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.modal = modal;
        this.Modal = Modal;
        this.editproductform = this.formBuilder.group({
            Productcode: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            Productname: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            Childcount: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    btnOk() {
        this.isSubmitted = true;
        console.log(this.editproductform);
        if (this.editproductform.valid) {
            // alert(this.editproductform.value.Childcount);
            if (this.editproductform.value.Childcount >= 1) {
                let product;
                if (this.productdata.ProductID) {
                    product = this.productdata.ProductID;
                }
                if (this.productdata.ProductId) {
                    product = this.productdata.ProductId;
                }
                console.log(product, this.editproductform.value.Productname, this.editproductform.value.Productcode);
                this.sqlservice.updatetblproducts(product, this.editproductform.value.Productname, this.editproductform.value.Productcode, this.editproductform.value.Childcount).then((res) => {
                    alert("Product Updated Successfully..");
                    this.modal.dismiss({
                        'dismissed': true,
                        componentProps: { closebtn: "false" },
                    });
                });
            }
            else {
                alert("Atleast Child Count Graterthan or Equal to 1.");
            }
        }
        else {
            alert("please enter details");
            return false;
        }
    }
    btnCancel() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { closebtn: "true" },
        });
    }
    get errorControl() {
        return this.editproductform.controls;
    }
    ionViewWillEnter() {
        console.log(JSON.parse(this.value));
        this.productdata = JSON.parse(this.value);
        this.Productname = this.productdata.ProductName;
        this.Productcode = this.productdata.ProductCode;
        this.Childcount = this.productdata.ChildCount;
        console.log(this.productdata);
    }
};
EditproductPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController }
];
EditproductPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.Input }]
};
EditproductPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-editproduct',
        template: _raw_loader_editproduct_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_editproduct_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], EditproductPage);



/***/ }),

/***/ 42732:
/*!***********************************************************************!*\
  !*** ./src/app/masters/editstorelocations/editstorelocations.page.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EditstorelocationsPage": () => (/* binding */ EditstorelocationsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_editstorelocations_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./editstorelocations.page.html */ 15811);
/* harmony import */ var _editstorelocations_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editstorelocations.page.scss */ 82685);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 80476);








let EditstorelocationsPage = class EditstorelocationsPage {
    constructor(route, formBuilder, sqlservice, modal, router) {
        this.route = route;
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.modal = modal;
        this.router = router;
        this.editstore = [];
        this.newSL = this.formBuilder.group({
            storelocation: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            // storelocation: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
            description: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        console.log(this.value, "this.value");
        this.sqlservice.gettblStoreLocationsbyid(this.value).then((res) => {
            if (res.rows.length == "0") {
            }
            else {
                for (let i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(0));
                    this.editstore.push(res.rows.item(0));
                    if ((i + 1) == res.rows.length) {
                        this.editstore1 = this.editstore;
                        console.log(this.editstore1);
                        this.storelocation = this.editstore1[0].StoreLocation;
                        this.description = this.editstore1[0].Description;
                    }
                }
            }
        });
    }
    btnOk() {
        this.isSubmitted = true;
        console.log(this.newSL);
        if (this.newSL.valid) {
            console.log(this.value, this.storelocation, this.description);
            this.sqlservice.edittblStoreLocations(this.value, this.newSL.value.storelocation, this.newSL.value.description).then((res) => {
                alert("successfully updated");
                this.btnCancel();
            });
        }
        else {
            alert("please enter details.");
            return false;
        }
    }
    btnCancel() {
        this.modal.dismiss({
            'dismissed': true
        });
    }
    get errorControl() {
        return this.newSL.controls;
    }
};
EditstorelocationsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.ModalController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router }
];
EditstorelocationsPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.Input }]
};
EditstorelocationsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-editstorelocations',
        template: _raw_loader_editstorelocations_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_editstorelocations_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], EditstorelocationsPage);



/***/ }),

/***/ 70318:
/*!***************************************************!*\
  !*** ./src/app/masters/edituser/edituser.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EdituserPage": () => (/* binding */ EdituserPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_edituser_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./edituser.page.html */ 16746);
/* harmony import */ var _edituser_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./edituser.page.scss */ 63082);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/sql.service */ 24210);








let EdituserPage = class EdituserPage {
    constructor(modal, sqlservice, route, formBuilder) {
        this.modal = modal;
        this.sqlservice = sqlservice;
        this.route = route;
        this.formBuilder = formBuilder;
        this.users = [];
        this.usersdata = [];
        this.newuser = this.formBuilder.group({
            // username: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
            password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            // usertype:['', Validators.required],
            // manager:['', Validators.required] 
        });
    }
    ngOnInit() {
    }
    btnOk() {
        this.isSubmitted = true;
        console.log(this.newuser);
        if (this.newuser.valid) {
            let UserId = this.userdetails.UserId;
            this.sqlservice.updateuser(UserId, this.newuser.value.password).then((res) => {
                alert("successfully updated.");
                this.modal.dismiss({
                    'dismissed': true,
                    componentProps: { closebtn: "false" },
                });
            });
        }
        else {
            alert("please enter details");
            return false;
        }
    }
    btnCancel() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { closebtn: "true" },
        });
    }
    ionViewWillEnter() {
        console.log(this.value);
        console.log(JSON.parse(this.value));
        this.userdetails = JSON.parse(this.value);
        this.name = this.userdetails.UserName;
        console.log(this.userdetails);
        // this.username=this.userdetails.UserName;
        this.password = this.userdetails.UserPWD;
        // this.sqlservice.getallUsers1(this.userdetails.ProductID).then((res:any)=>{
        //   console.log(res); 
        //   this.users=[];
        //   for(var i=0;i<res.rows.length;i++){
        //   console.log(i,"i");      
        //   this.users.push(res.rows.item(i));
        //   console.log(this.users,"users")
        //   if(i==(res.rows.length-1)){
        //     this.usersdata=this.users;
        //   }
        //   }
        // })
    }
    get errorControl() {
        return this.newuser.controls;
    }
};
EdituserPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder }
];
EdituserPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.Input }]
};
EdituserPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-edituser',
        template: _raw_loader_edituser_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_edituser_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], EdituserPage);



/***/ }),

/***/ 52795:
/*!*********************************************************************!*\
  !*** ./src/app/masters/new-storelocation/new-storelocation.page.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NewStorelocationPage": () => (/* binding */ NewStorelocationPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_new_storelocation_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./new-storelocation.page.html */ 65174);
/* harmony import */ var _new_storelocation_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./new-storelocation.page.scss */ 39584);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);







let NewStorelocationPage = class NewStorelocationPage {
    constructor(modal, sqlservice, formBuilder) {
        this.modal = modal;
        this.sqlservice = sqlservice;
        this.formBuilder = formBuilder;
        this.newSL = this.formBuilder.group({
            storelocation: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            // ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'),Validators.required])],
            description: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    get errorControl() {
        return this.newSL.controls;
    }
    ngOnInit() {
    }
    btnOk() {
        this.isSubmitted = true;
        if (this.newSL.valid) {
            this.sqlservice.checkstorelocation(this.newSL.value.storelocation).then((res1) => {
                if (res1.rows.length == 0) {
                    this.sqlservice.createStoreLocations(this.newSL.value.storelocation, this.newSL.value.description).then((res) => {
                        alert("successfully created");
                        this.modal.dismiss({
                            'dismissed': true
                        });
                    });
                }
                else {
                    alert("storelocation already exisits.");
                }
            });
        }
        else {
            alert("please enter details.");
            return false;
        }
    }
    btnCancel() {
        this.modal.dismiss({
            'dismissed': true
        });
    }
};
NewStorelocationPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder }
];
NewStorelocationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-new-storelocation',
        template: _raw_loader_new_storelocation_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_new_storelocation_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], NewStorelocationPage);



/***/ }),

/***/ 11265:
/*!***************************************************!*\
  !*** ./src/app/masters/new-user/new-user.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NewUserPage": () => (/* binding */ NewUserPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_new_user_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./new-user.page.html */ 485);
/* harmony import */ var _new_user_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./new-user.page.scss */ 68108);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);








let NewUserPage = class NewUserPage {
    constructor(modal, sqlservice, route, formBuilder) {
        this.modal = modal;
        this.sqlservice = sqlservice;
        this.route = route;
        this.formBuilder = formBuilder;
        this.users = [];
        this.usersdata = [];
        this.checkboxvaluestring = 0;
        this.newuser = this.formBuilder.group({
            username: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.pattern('[a-zA-Z ]*'), _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required])],
            password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            usertype: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
            manager: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        this.sqlservice.getallUsers().then((res) => {
            console.log(res);
            this.users = [];
            for (var i = 0; i < res.rows.length; i++) {
                console.log(i, "i");
                this.users.push(res.rows.item(i));
                console.log(this.users, "users");
                if (i == (res.rows.length - 1)) {
                    this.usersdata = this.users;
                }
            }
        });
    }
    btnOk() {
        this.isSubmitted = true;
        if (this.newuser.valid) {
            let data = {
                UserName: this.newuser.value.username,
                UserPWD: this.newuser.value.password,
                UserType: this.newuser.value.usertype,
                ManagerId: parseInt(this.newuser.value.manager),
                IsActive: this.checkboxvaluestring
            };
            console.log(data, "data");
            // checking user is already exists
            debugger;
            this.sqlservice.getUsersDwithUserName(this.newuser.value.username).then((res) => {
                console.log(res.rows.length);
                if (res.rows.length == "0") {
                    this.sqlservice.insertNewuserdata(data).then((res1) => {
                        // console.log(res1.rows);
                        // console.log(res1.rows.item(0));
                        alert("user created successfully.");
                        this.modal.dismiss({
                            'dismissed': true
                        });
                        //  this.newuser.reset();
                        //  this.isSubmitted=false;
                    }).catch((err) => {
                        console.log(err);
                    });
                }
                else {
                    alert("User Already Exists");
                }
            });
        }
        else {
            // alert("Please enter Details");
            return false;
        }
    }
    btnCancel() {
        this.modal.dismiss({
            'dismissed': true
        });
    }
    checkboxvalue(ev) {
        console.log(ev.detail.checked);
        if (ev.detail.checked == true) {
            this.checkboxvaluestring = 1;
        }
        else {
            this.checkboxvaluestring = 0;
        }
    }
    get errorControl() {
        return this.newuser.controls;
    }
};
NewUserPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder }
];
NewUserPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-new-user',
        template: _raw_loader_new_user_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_new_user_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], NewUserPage);



/***/ }),

/***/ 25868:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alert-dto-main/alert-dto-main.page.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertDtoMainPage": () => (/* binding */ AlertDtoMainPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_alert_dto_main_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./alert-dto-main.page.html */ 85191);
/* harmony import */ var _alert_dto_main_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./alert-dto-main.page.scss */ 20978);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);







let AlertDtoMainPage = class AlertDtoMainPage {
    constructor(formBuilder, api, alertController, modal) {
        this.formBuilder = formBuilder;
        this.api = api;
        this.alertController = alertController;
        this.modal = modal;
        this.outboundform = this.formBuilder.group({
            OuterId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        if (this.outboundform.valid) {
            this.api.GetDtoMain({
                Id: this.outboundform.value.OuterId,
                // WareHouseId:"A901"
                WareHouseId: this.warehousedetails.Wid
            }).subscribe((res) => {
                if (res.status == "failed") {
                    alert("There is No Information about OuterId Please enter Different OuterId.");
                    this.outboundform.controls['OuterId'].reset();
                }
                else {
                    console.log(res);
                    this.data = res.Data[0].Main;
                    this.header = res.Data[0].Main[0].Header;
                    console.log(this.data);
                    this.tablename = res.Data[0].TableName;
                    if (this.tablename == "tblPalletMain") {
                        this.datatype = "pallet";
                    }
                    else {
                        this.datatype = "case";
                    }
                    this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
                    let OutBoundpushtoarray = [];
                    if (this.movementDtoMain == null || this.movementDtoMain == '' || this.movementDtoMain == undefined) {
                        let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                        OutBoundpushtoarray.push(data);
                        localStorage.setItem("movementDtoMain", JSON.stringify(OutBoundpushtoarray));
                        this.modal.dismiss({
                            'dismissed': true,
                            componentProps: { notopen: "false" },
                        });
                    }
                    else {
                        let countinnerid = JSON.parse(localStorage.getItem("movementDtoMain"));
                        console.log(countinnerid);
                        let ismatch = 0;
                        for (let i = 0; i < countinnerid.length; i++) {
                            console.log(countinnerid[i]);
                            if (countinnerid[i].OuterId == this.outboundform.value.OuterId) {
                                ismatch = 1;
                            }
                            if ((i + 1) == countinnerid.length) {
                                if (ismatch == 1) {
                                    alert("OuterId already exsits.Please Enter Different OuterId.");
                                    this.outboundform.controls['OuterId'].reset();
                                }
                                else {
                                    // checking scanned id in local memory is not equal
                                    let newoutboundidarray = [];
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        newoutboundidarray.push(countinnerid[i]);
                                    }
                                    let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                                    newoutboundidarray.push(data);
                                    console.log(newoutboundidarray);
                                    localStorage.setItem("movementDtoMain", JSON.stringify(newoutboundidarray));
                                    this.modal.dismiss({
                                        'dismissed': true,
                                        componentProps: { notopen: "false" },
                                    });
                                }
                            }
                        }
                    }
                }
            });
        }
        else {
            alert("Please Enter OuterId.");
            return false;
        }
    }
    close() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        // autofocus input field
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
    }
};
AlertDtoMainPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController }
];
AlertDtoMainPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewChild, args: ['input',] }]
};
AlertDtoMainPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-alert-dto-main',
        template: _raw_loader_alert_dto_main_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_alert_dto_main_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AlertDtoMainPage);



/***/ }),

/***/ 54319:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alert-mainto-d/alert-mainto-d.page.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertMaintoDPage": () => (/* binding */ AlertMaintoDPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_alert_mainto_d_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./alert-mainto-d.page.html */ 73173);
/* harmony import */ var _alert_mainto_d_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./alert-mainto-d.page.scss */ 90429);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);







let AlertMaintoDPage = class AlertMaintoDPage {
    constructor(formBuilder, api, alertController, modal) {
        this.formBuilder = formBuilder;
        this.api = api;
        this.alertController = alertController;
        this.modal = modal;
        this.outboundform = this.formBuilder.group({
            OuterId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        if (this.outboundform.valid) {
            this.api.GetMaintoD({
                Id: this.outboundform.value.OuterId,
                WareHouseId: this.warehousedetails.Wid
            }).subscribe((res) => {
                if (res.status == "failed") {
                    alert("There is No Information about OuterId Please enter Different OuterId.");
                    this.outboundform.controls['OuterId'].reset();
                }
                else {
                    console.log(res);
                    this.data = res.Data[0].Main;
                    this.header = res.Data[0].Main[0].Header;
                    console.log(this.data);
                    this.tablename = res.Data[0].TableName;
                    if (this.tablename == "tblPalletMain") {
                        this.datatype = "pallet";
                    }
                    else {
                        this.datatype = "case";
                    }
                    this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
                    let OutBoundpushtoarray = [];
                    if (this.movementMaintoD == null || this.movementMaintoD == '' || this.movementMaintoD == undefined) {
                        let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                        OutBoundpushtoarray.push(data);
                        localStorage.setItem("movementMaintoD", JSON.stringify(OutBoundpushtoarray));
                        this.modal.dismiss({
                            'dismissed': true,
                            componentProps: { notopen: "false" },
                        });
                    }
                    else {
                        let countinnerid = JSON.parse(localStorage.getItem("movementMaintoD"));
                        console.log(countinnerid);
                        let ismatch = 0;
                        for (let i = 0; i < countinnerid.length; i++) {
                            console.log(countinnerid[i]);
                            if (countinnerid[i].OuterId == this.outboundform.value.OuterId) {
                                ismatch = 1;
                            }
                            if ((i + 1) == countinnerid.length) {
                                if (ismatch == 1) {
                                    alert("OuterId already exsits.Please Enter Different OuterId.");
                                    this.outboundform.controls['OuterId'].reset();
                                }
                                else {
                                    // checking scanned id in local memory is not equal
                                    let newoutboundidarray = [];
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        newoutboundidarray.push(countinnerid[i]);
                                    }
                                    let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                                    newoutboundidarray.push(data);
                                    console.log(newoutboundidarray);
                                    localStorage.setItem("movementMaintoD", JSON.stringify(newoutboundidarray));
                                    this.modal.dismiss({
                                        'dismissed': true,
                                        componentProps: { notopen: "false" },
                                    });
                                }
                            }
                        }
                    }
                }
            });
        }
        else {
            alert("Please Enter OuterId.");
            return false;
        }
    }
    close() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        // autofocus input field
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
    }
};
AlertMaintoDPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController }
];
AlertMaintoDPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewChild, args: ['input',] }]
};
AlertMaintoDPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-alert-mainto-d',
        template: _raw_loader_alert_mainto_d_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_alert_mainto_d_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AlertMaintoDPage);



/***/ }),

/***/ 71286:
/*!****************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushdetails/flushdetails.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushdetailsPage": () => (/* binding */ FlushdetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_flushdetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./flushdetails.page.html */ 92865);
/* harmony import */ var _flushdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flushdetails.page.scss */ 69560);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);







let FlushdetailsPage = class FlushdetailsPage {
    constructor(formBuilder, api, alertController, modal) {
        this.formBuilder = formBuilder;
        this.api = api;
        this.alertController = alertController;
        this.modal = modal;
        this.outboundform = this.formBuilder.group({
            OuterId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        if (this.outboundform.valid) {
            this.api.flushstockstep1({
                Id: this.outboundform.value.OuterId,
                WareHouseId: this.warehousedetails.Wid
            }).subscribe((res1) => {
                console.log(res1);
                if (res1.status == "failed") {
                    alert(res1.message);
                    this.outboundform.controls['OuterId'].reset();
                }
                else {
                    this.api.flushstockstep2({
                        Id: this.outboundform.value.OuterId,
                        WareHouseId: this.warehousedetails.Wid
                    }).subscribe((res) => {
                        if (res.status == "failed") {
                            alert(res.message);
                            this.outboundform.controls['OuterId'].reset();
                        }
                        else {
                            console.log(res);
                            this.data = res.Data[0].Main;
                            this.header = res.Data[0].Main[0].Header;
                            console.log(this.data);
                            this.tablename = res.Data[0].TableName;
                            this.datatype = res.Data[0].Type;
                            this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
                            let OutBoundpushtoarray = [];
                            if (this.flushstock == null || this.flushstock == '' || this.flushstock == undefined) {
                                let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                                OutBoundpushtoarray.push(data);
                                localStorage.setItem("flushstock", JSON.stringify(OutBoundpushtoarray));
                                this.modal.dismiss({
                                    'dismissed': true,
                                    componentProps: { notopen: "false" },
                                });
                            }
                            else {
                                let countinnerid = JSON.parse(localStorage.getItem("flushstock"));
                                console.log(countinnerid);
                                let ismatch = 0;
                                for (let i = 0; i < countinnerid.length; i++) {
                                    console.log(countinnerid[i]);
                                    if (countinnerid[i].OuterId == this.outboundform.value.OuterId) {
                                        ismatch = 1;
                                    }
                                    if ((i + 1) == countinnerid.length) {
                                        if (ismatch == 1) {
                                            alert("OuterId already exsits.Please Enter Different OuterId.");
                                            this.outboundform.controls['OuterId'].reset();
                                        }
                                        else {
                                            // checking scanned id in local memory is not equal
                                            let newoutboundidarray = [];
                                            for (let i = 0; i < countinnerid.length; i++) {
                                                newoutboundidarray.push(countinnerid[i]);
                                            }
                                            let data = { type: this.datatype, OuterId: this.outboundform.value.OuterId, tablename: this.tablename, header: this.header };
                                            newoutboundidarray.push(data);
                                            console.log(newoutboundidarray);
                                            localStorage.setItem("flushstock", JSON.stringify(newoutboundidarray));
                                            this.modal.dismiss({
                                                'dismissed': true,
                                                componentProps: { notopen: "false" },
                                            });
                                        }
                                    }
                                }
                            }
                        }
                    });
                }
            });
        }
        else {
            alert("Please Enter OuterId.");
            return false;
        }
    }
    close() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        // autofocus input field
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
    }
};
FlushdetailsPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController }
];
FlushdetailsPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewChild, args: ['input',] }]
};
FlushdetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-flushdetails',
        template: _raw_loader_flushdetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_flushdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], FlushdetailsPage);



/***/ }),

/***/ 70298:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacedetail/replacedetail.page.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReplacedetailPage": () => (/* binding */ ReplacedetailPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_replacedetail_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./replacedetail.page.html */ 26406);
/* harmony import */ var _replacedetail_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./replacedetail.page.scss */ 20157);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);







let ReplacedetailPage = class ReplacedetailPage {
    constructor(formBuilder, api, Modal) {
        this.formBuilder = formBuilder;
        this.api = api;
        this.Modal = Modal;
        this.replacedatapushtoarray = [];
        this.replacedetails = this.formBuilder.group({
            Data: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        if (this.replacedetails.valid) {
            this.detailsdata = JSON.parse(localStorage.getItem("replacedetails"));
            if (this.detailsdata == null || this.detailsdata == '' || this.detailsdata == undefined) {
                let data = { NewOuterId: this.replacedetails.value.Data, StoredOuterId: this.storedOuterId };
                this.replacedatapushtoarray.push(data);
                // this.api.replacementsouterid({}).subscribe((res:any)=>{
                //     if(res.message=="No Data Found"){
                localStorage.setItem("replacedetails", JSON.stringify(this.replacedatapushtoarray));
                this.Modal.dismiss({
                    'dismissed': true,
                    componentProps: { notopen: "false" },
                });
                // }else{
                //   alert("Please")
                // }         
                // })                   
            }
            else {
                let countinnerid = JSON.parse(localStorage.getItem("replacedetails"));
                console.log(countinnerid);
                let ismatch = 0;
                for (let i = 0; i < countinnerid.length; i++) {
                    console.log(countinnerid[i]);
                    if (countinnerid[i].NewOuterId == this.replacedetails.value.Data) {
                        ismatch = 1;
                    }
                    if ((i + 1) == countinnerid.length) {
                        if (ismatch == 1) {
                            alert("please enter different OuterId.");
                            this.replacedetails.controls["Data"].reset();
                        }
                        else {
                            let newinneridarray = [];
                            for (let i = 0; i < countinnerid.length; i++) {
                                newinneridarray.push(countinnerid[i]);
                            }
                            let data = { NewOuterId: this.replacedetails.value.Data, StoredOuterId: this.storedOuterId };
                            newinneridarray.push(data);
                            console.log(newinneridarray);
                            let newarry = newinneridarray;
                            localStorage.setItem("replacedetails", JSON.stringify(newarry));
                            this.Modal.dismiss({
                                'dismissed': true,
                                componentProps: { notopen: "false" },
                            });
                        }
                    }
                }
            }
        }
        else {
            alert("Please Enter OuterId");
            return false;
        }
    }
    ionViewWillEnter() {
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        console.log(this.Data);
        this.storedOuterId = this.Data.OuterId;
    }
    close() {
        this.Modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
};
ReplacedetailPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController }
];
ReplacedetailPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.ViewChild, args: ['input',] }],
    Data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.Input }]
};
ReplacedetailPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-replacedetail',
        template: _raw_loader_replacedetail_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_replacedetail_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ReplacedetailPage);



/***/ }),

/***/ 9553:
/*!*****************************************************************************************!*\
  !*** ./src/app/warehouses/alerts/create-warehouse-alert/create-warehouse-alert.page.ts ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehouseAlertPage": () => (/* binding */ CreateWarehouseAlertPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_create_warehouse_alert_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./create-warehouse-alert.page.html */ 16062);
/* harmony import */ var _create_warehouse_alert_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create-warehouse-alert.page.scss */ 62910);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite-db-copy/ngx */ 31799);







let CreateWarehouseAlertPage = class CreateWarehouseAlertPage {
    constructor(createModal, modal, route, sqliteDbCopy) {
        this.createModal = createModal;
        this.modal = modal;
        this.route = route;
        this.sqliteDbCopy = sqliteDbCopy;
    }
    ngOnInit() {
    }
    btnYes() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__awaiter)(this, void 0, void 0, function* () {
            this.route.navigate(["/create-warehouse"]);
            this.modal.dismiss();
            // const createWH = await this.createModal.create({
            //   component:CreateWarehousePage,
            //   cssClass: 'my-custom-class'
            // })
            // createWH.present()
            // this.modal.dismiss()
        });
    }
    btnNo() {
        this.modal.dismiss();
        this.sqliteDbCopy.copy('HHT.db', 2)
            .then((res) => console.log(res))
            .catch((error) => console.error(error));
    }
};
CreateWarehouseAlertPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_2__.SqliteDbCopy }
];
CreateWarehouseAlertPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-create-warehouse-alert',
        template: _raw_loader_create_warehouse_alert_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_create_warehouse_alert_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], CreateWarehouseAlertPage);



/***/ }),

/***/ 83216:
/*!***********************************************************!*\
  !*** ./src/app/masters/editproduct/editproduct.page.scss ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".heading {\n  text-align: center;\n  background: darkred;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n  padding: 3px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.width {\n  width: -webkit-fill-available;\n  border: 1px solid;\n  padding: 7px;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  border: 1px solid;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImVkaXRwcm9kdWN0LnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUdKOztBQURBO0VBQ0ksNkJBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUFJSjs7QUFGQTtFQUNJLDZCQUFBO0VBQ0EsaUJBQUE7QUFLSiIsImZpbGUiOiJlZGl0cHJvZHVjdC5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuaGVhZGluZ3tcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYmFja2dyb3VuZDogZGFya3JlZDtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgcGFkZGluZzogM3B4O1xufVxuLmNvbnRlbnRiZ3tcbiAgICAtLWJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4uYWxpZ25tZW50e1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xuICAgIG1hcmdpbjogNXB4O1xufVxuLndpZHRoe1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkO1xuICAgIHBhZGRpbmc6IDdweDtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIGJvcmRlcjoxcHggc29saWQ7XG59XG5cbiAgIl19 */");

/***/ }),

/***/ 82685:
/*!*************************************************************************!*\
  !*** ./src/app/masters/editstorelocations/editstorelocations.page.scss ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".heading {\n  text-align: center;\n  background: darkred;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n  padding: 3px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.width {\n  width: -webkit-fill-available;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImVkaXRzdG9yZWxvY2F0aW9ucy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUFDSjs7QUFDQTtFQUNJLHFCQUFBO0FBRUo7O0FBQUE7RUFDSSxtQkFBQTtBQUdKOztBQURBO0VBQ0ksaUJBQUE7RUFDQSxXQUFBO0FBSUo7O0FBRkE7RUFDSSw2QkFBQTtBQUtKOztBQUhBO0VBQ0ksNkJBQUE7QUFNSiIsImZpbGUiOiJlZGl0c3RvcmVsb2NhdGlvbnMucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmhlYWRpbmd7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGJhY2tncm91bmQ6IGRhcmtyZWQ7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIG1hcmdpbjogMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIHBhZGRpbmc6IDNweDtcbn1cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmZvb3RlcmJne1xuICAgIGJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4uYWxpZ25tZW50e1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xuICAgIG1hcmdpbjogNXB4O1xufVxuLndpZHRoe1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xufVxuLmlucHV0YWxpZ257XG4gICAgd2lkdGg6IC13ZWJraXQtZmlsbC1hdmFpbGFibGU7XG59XG5cbiAgIl19 */");

/***/ }),

/***/ 63082:
/*!*****************************************************!*\
  !*** ./src/app/masters/edituser/edituser.page.scss ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".heading {\n  text-align: center;\n  background: darkred;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n  padding: 3px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.width {\n  width: -webkit-fill-available;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImVkaXR1c2VyLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUdKOztBQURBO0VBQ0ksNkJBQUE7QUFJSjs7QUFGQTtFQUNJLDZCQUFBO0FBS0oiLCJmaWxlIjoiZWRpdHVzZXIucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmhlYWRpbmd7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGJhY2tncm91bmQ6IGRhcmtyZWQ7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIG1hcmdpbjogMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIHBhZGRpbmc6IDNweDtcbn1cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmFsaWdubWVudHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBtYXJnaW46IDVweDtcbn1cbi53aWR0aHtcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xufVxuXG4gICJdfQ== */");

/***/ }),

/***/ 39584:
/*!***********************************************************************!*\
  !*** ./src/app/masters/new-storelocation/new-storelocation.page.scss ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".heading {\n  text-align: center;\n  background: darkred;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n  padding: 3px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.width {\n  width: -webkit-fill-available;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm5ldy1zdG9yZWxvY2F0aW9uLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7QUFFSjs7QUFBQTtFQUNJLG1CQUFBO0FBR0o7O0FBREE7RUFDSSxpQkFBQTtFQUNBLFdBQUE7QUFJSjs7QUFGQTtFQUNJLDZCQUFBO0FBS0o7O0FBSEE7RUFDSSw2QkFBQTtBQU1KIiwiZmlsZSI6Im5ldy1zdG9yZWxvY2F0aW9uLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5oZWFkaW5ne1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBiYWNrZ3JvdW5kOiBkYXJrcmVkO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICBtYXJnaW46IDBweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBwYWRkaW5nOiAzcHg7XG59XG4uY29udGVudGJne1xuICAgIC0tYmFja2dyb3VuZDogc2t5Ymx1ZTtcbn1cbi5mb290ZXJiZ3tcbiAgICBiYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmFsaWdubWVudHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBtYXJnaW46IDVweDtcbn1cbi53aWR0aHtcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xufVxuXG4gICJdfQ== */");

/***/ }),

/***/ 68108:
/*!*****************************************************!*\
  !*** ./src/app/masters/new-user/new-user.page.scss ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".heading {\n  text-align: center;\n  background: darkred;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n  padding: 3px;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.width {\n  width: -webkit-fill-available;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm5ldy11c2VyLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUdKOztBQURBO0VBQ0ksNkJBQUE7QUFJSjs7QUFGQTtFQUNJLDZCQUFBO0FBS0oiLCJmaWxlIjoibmV3LXVzZXIucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmhlYWRpbmd7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGJhY2tncm91bmQ6IGRhcmtyZWQ7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIG1hcmdpbjogMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIHBhZGRpbmc6IDNweDtcbn1cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmFsaWdubWVudHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBtYXJnaW46IDVweDtcbn1cbi53aWR0aHtcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xufVxuXG4gICJdfQ== */");

/***/ }),

/***/ 20978:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alert-dto-main/alert-dto-main.page.scss ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhbGVydC1kdG8tbWFpbi5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 90429:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alert-mainto-d/alert-mainto-d.page.scss ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhbGVydC1tYWludG8tZC5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 69560:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushdetails/flushdetails.page.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJmbHVzaGRldGFpbHMucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 20157:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacedetail/replacedetail.page.scss ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJyZXBsYWNlZGV0YWlsLnBhZ2Uuc2NzcyJ9 */");

/***/ }),

/***/ 62910:
/*!*******************************************************************************************!*\
  !*** ./src/app/warehouses/alerts/create-warehouse-alert/create-warehouse-alert.page.scss ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".title {\n  text-align: left;\n  color: white;\n}\n\n.header {\n  --background: cornflowerblue;\n}\n\n.btnText {\n  text-transform: none;\n  font-weight: bold;\n  color: black;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNyZWF0ZS13YXJlaG91c2UtYWxlcnQucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZ0JBQUE7RUFFQSxZQUFBO0FBQUo7O0FBRUE7RUFDSSw0QkFBQTtBQUNKOztBQUNBO0VBQ0ksb0JBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUFFSiIsImZpbGUiOiJjcmVhdGUtd2FyZWhvdXNlLWFsZXJ0LnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50aXRsZXtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xuICAgIC8vIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGNvbG9yOiB3aGl0ZTtcbn1cbi5oZWFkZXJ7XG4gICAgLS1iYWNrZ3JvdW5kOiBjb3JuZmxvd2VyYmx1ZTtcbn1cbi5idG5UZXh0e1xuICAgIHRleHQtdHJhbnNmb3JtOiBub25lO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGNvbG9yOiBibGFjaztcbn0iXX0= */");

/***/ }),

/***/ 18430:
/*!*************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/editproduct/editproduct.page.html ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Product Details</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content>\n<br>\n<form [formGroup]=\"editproductform\">\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Product Code:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"Productcode\" [(ngModel)]=\"this.Productcode\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.Productcode.errors?.required\">\n  Please Enter Product Code.\n</div>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Product Name:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"Productname\" [(ngModel)]=\"this.Productname\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.Productname.errors?.required\">\n  Please Enter Product Code.\n</div>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Child Count:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"Childcount\" [(ngModel)]=\"this.Childcount\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.Childcount.errors?.required\">\n  Please Enter ChildCount.\n</div>\n</form>\n\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <div class=\"btn-group\" style=\"float: right;padding-right: 7px;\">\n    <ion-button (click)=\"btnOk()\" class=\"iongreenbutton\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n    </ion-button>\n    <ion-button (click)=\"btnCancel()\"  class=\"ionbtn1 ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>");

/***/ }),

/***/ 15811:
/*!***************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/editstorelocations/editstorelocations.page.html ***!
  \***************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Details</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content class=\"contentbg\">\n<br>\n<form [formGroup]=\"newSL\">\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">S.L:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"storelocation\" [(ngModel)]=\"this.storelocation\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.storelocation.errors?.required\">\n  Please Enter store location.\n</div>\n\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Description:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\" [(ngModel)]=\"this.description\" formControlName=\"description\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.description.errors?.required\">\n  Please Enter description.\n</div>\n</form>\n\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <div class=\"btn-group\" style=\"float: right;padding-right: 7px;\">\n    <ion-button (click)=\"btnOk()\" class=\"iongreenbutton\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n \n    </ion-button>\n    <ion-button (click)=\"btnCancel()\"  class=\"ionbtn1 ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n     \n    </ion-button>\n  </div>\n</ion-footer>");

/***/ }),

/***/ 16746:
/*!*******************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/edituser/edituser.page.html ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Details</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content class=\"contentbg\">\n<br>\n<form [formGroup]=\"newuser\">\n<!-- <ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">User Name:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\" Maxlength =\"20\" formControlName=\"username\" [(ngModel)]=\"this.username\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"newuser.get('username').hasError('pattern') && newuser.get('username').touched\">\n  <p style=\"color:red;\">User Name allows only lower/upper case letters.</p>\n</div>  -->\n<!-- <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.username.errors?.required\">\n  Please Enter User Name.\n</div> -->\n<ion-row>\n  <ion-col style=\"text-align:center;\">\n    User Name: {{this.name}}\n  </ion-col>\n</ion-row>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Password:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"password\" formControlName=\"password\" [(ngModel)]=\"this.password\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.password.errors?.required\">\n  Please Enter Password.\n</div>\n<!-- <div style=\"text-align: right;padding-right: 24px;\">\n  <ion-checkbox (ionChange)=\"checkboxvalue($event)\"></ion-checkbox>  <span>  Is Active</span>\n</div>\n\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">User Type:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <select class=\"width\"  placeholder=\"choose\" formControlName=\"usertype\" [(ngModel)]=\"this.usertype\">\n       <option value=\"1\">operator</option>\n      <option value=\"2\">super</option>\n      <option value=\"3\">manager</option>\n    </select>\n  </ion-col>\n</ion-row>\n\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.usertype.errors?.required\">\n  Please Select User Type.\n</div>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Manager:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <select class=\"width\"  formControlName=\"manager\" [(ngModel)]=\"this.manager\" placeholder=\"choose\"> \n      <option *ngFor=\"let data of this.usersdata\" value=\"{{data.UserId}}\">{{data.UserName}}</option>\n    \n    </select>\n  </ion-col>\n</ion-row> -->\n\n<!-- <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.manager.errors?.required\">\n  Please Select Manager.\n</div> -->\n</form>\n<div class=\"btn-group\" style=\"float: right;padding-right: 7px;\">\n  <ion-button (click)=\"btnOk()\" class=\"iongreenbutton\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n  </ion-button>\n  <ion-button (click)=\"btnCancel()\"  class=\"ionbtn1 ionredbutton\">\n    <ion-icon name=\"close-outline\"></ion-icon>\n\n  </ion-button>\n</div>\n</ion-content>\n");

/***/ }),

/***/ 65174:
/*!*************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/new-storelocation/new-storelocation.page.html ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Details</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content class=\"contentbg\">\n<br>\n<form [formGroup]=\"newSL\">\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">S.L:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"storelocation\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.storelocation.errors?.required\">\n  Please Enter store location.\n</div>\n\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Description:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\" Maxlength =\"20\" formControlName=\"description\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.description.errors?.required\">\n  Please Enter description.\n</div>\n</form>\n\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <div class=\"btn-group\" style=\"float: right;padding-right: 7px;\">\n    <ion-button (click)=\"btnOk()\" class=\"iongreenbutton\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n    <ion-button (click)=\"btnCancel()\"  class=\"ionbtn1 ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>");

/***/ }),

/***/ 485:
/*!*******************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/new-user/new-user.page.html ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Details</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content class=\"contentbg\">\n<br>\n<form [formGroup]=\"newuser\">\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">User Name:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"text\"  formControlName=\"username\"  class=\"inputalign\">\n  </ion-col>\n</ion-row>\n<div class=\"ion-text-right errormsg\" *ngIf=\"newuser.get('username').hasError('pattern') && newuser.get('username').touched\">\n  <p style=\"color:red;\">User Name allows only lower/upper case letters.</p>\n</div> \n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.username.errors?.required\">\n  Please Enter User Name.\n</div>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Password:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <input type=\"password\"  formControlName=\"password\" class=\"inputalign\">\n  </ion-col>\n</ion-row>\n\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.password.errors?.required\">\n  Please Enter Password.\n</div>\n<div style=\"text-align: right;padding-right: 24px;\">\n  <ion-checkbox (ionChange)=\"checkboxvalue($event)\"></ion-checkbox>  <span>  Is Active</span>\n</div>\n\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">User Type:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <select class=\"width\"  placeholder=\"choose\" formControlName=\"usertype\">\n       <option value=\"operator\">operator</option>\n      <option value=\"super\">super</option>\n      <option value=\"manager\">manager</option>\n    </select>\n  </ion-col>\n</ion-row>\n\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.usertype.errors?.required\">\n  Please Select User Type.\n</div>\n<ion-row>\n  <ion-col size=\"4\">\n    <p class=\"alignment\">Manager:</p>\n  </ion-col>\n  <ion-col size=\"8\">\n    <select class=\"width\"  formControlName=\"manager\" placeholder=\"choose\"> \n      <option *ngFor=\"let data of this.usersdata\" value=\"{{data.UserId}}\">{{data.UserName}}</option>\n    \n    </select>\n  </ion-col>\n</ion-row>\n\n<div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.manager.errors?.required\">\n  Please Select Manager.\n</div>\n</form>\n<div class=\"btn-group\" style=\"float: right;padding-right: 7px;\">\n  <ion-button (click)=\"btnOk()\" class=\"iongreenbutton\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n  </ion-button>\n  <ion-button (click)=\"btnCancel()\"  class=\"ionbtn1 ionredbutton\">\n    <ion-icon name=\"close-outline\"></ion-icon>\n  </ion-button>\n</div>\n</ion-content>\n");

/***/ }),

/***/ 85191:
/*!************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/alert-dto-main/alert-dto-main.page.html ***!
  \************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"outboundform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <ion-input type=\"text\"\n       class=\"width100 ionselectborder\"  #input  (keyup.enter)=\"submit()\" formControlName=\"OuterId\" >\n       </ion-input> \n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize\" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ }),

/***/ 73173:
/*!************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/alert-mainto-d/alert-mainto-d.page.html ***!
  \************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"outboundform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <ion-input type=\"text\"\n       class=\"width100 ionselectborder\"  #input  (keyup.enter)=\"submit()\" formControlName=\"OuterId\" >\n       </ion-input> \n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize\" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ }),

/***/ 92865:
/*!********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/flushdetails/flushdetails.page.html ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"outboundform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <ion-input type=\"text\"\n       class=\"width100 ionselectborder\"  #input  (keyup.enter)=\"submit()\" formControlName=\"OuterId\" >\n       </ion-input> \n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize\" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ }),

/***/ 26406:
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/replacedetail/replacedetail.page.html ***!
  \**********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"replacedetails\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\"> \n         <ion-input type=\"text\"\n       class=\"width100 ionselectborder\"  #input (keyup.enter)=\"submit()\" formControlName=\"Data\">\n       </ion-input>\n       </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button> \n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ }),

/***/ 16062:
/*!*********************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/warehouses/alerts/create-warehouse-alert/create-warehouse-alert.page.html ***!
  \*********************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Ware houses</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n <h3 style=\"text-align: center;\">Create Ware house?</h3>\n <p style=\"text-align: center;\">\n   <ion-button  class=\"iongreenbutton\" (click)=\"btnYes()\">        \n       <ion-icon name=\"checkmark-outline\"></ion-icon>  \n   </ion-button> \n   <ion-button class=\"ionredbutton\" (click)=\"btnNo()\">\n     <ion-icon name=\"close-outline\"></ion-icon>\n    </ion-button>\n </p>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=common.js.map