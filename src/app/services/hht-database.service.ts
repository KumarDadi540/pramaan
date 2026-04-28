import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { SqlService } from './sql.service';

@Injectable({
  providedIn: 'root',
})
export class HhtDatabaseService {
  // Live
  // API_HOST: string="https://pramaan.kmbs.co.in/hht/api";
  // Testing
  API_HOST: string = 'https://pramaan.kmbs.co.in/api';
  
  appMode: string;

  constructor(private http: HttpClient, public sqlservice: SqlService) {
    // development database
    // this.API_HOST= "http://3.108.227.168/hht/api";
    //production datatbase
    //this.API_HOST= "http://45.114.246.101/hht/api";
    // this.API_HOST= "http://45.114.246.101/hht/api";
  }
  // getproducts
  getProducts() {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.get(`${this.API_HOST}/products/`).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  getProductsbyname() {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.get(`${this.API_HOST}/products/getName/`).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }

  // checking innerid available in inbounddetails(inner id validations);
  checkinnerid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/inbounddetail/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // save process inboundmain and inboundetail api
  checkinboundmain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/inboundmain/`, formdata,{headers:reqHeader}).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  //check outerinboundmain and pallet validation api
  checkouteridvalidationforinbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/inboundmain/checkoi/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //wharehouse code checking
  checkwharehosue(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/checkwh/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // save process palletmain and palletdetails api
  saveprocesspalletmain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/pallet/update/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // checking palletid lost or damage in server
  checkpalletiddamage(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/pallet/checkibm/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // checking palletid exist on inboundmain
  checkpalletidinboundmain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/pallet/checkouterid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // checking palletid in tblPalletDetails
  checkpalletidinpalletdetails(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/pallet/checkscannedid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //checking pallet id not oresent in the outbounddetails table
  checkpalletidinoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/pallet/checkidinobd/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //checking palletid is available in tblpalletmain
  checkpalletidpalletmain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/pallet/checkouteridpallet/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  // outbound related api's
  // checking sapid

  sapid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/outbound/fetchsap/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // outbound3 checking pallet breakage in pallet
  checkbreakagepalletinOutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checksidbp/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //outbound4 checking breakage inbound
  checkbreakageinboundinOutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checksidob/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //outbound6 pallet break
  checkpalletbreakchildinOutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checksidob/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //outbound 7 checkexcess/
  checkexcess(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checkexcess/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //Checkdatainpallet
  palletdatacheckingonoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/OuterIdcheckinginpallet/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //Checkdatainbound
  inbounddatacheckingonoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/inboundchecking/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //checking outbound/outeridbreak/
  OuterIdBreak(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/outeridbreak/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // Check product compatibility with SAPID
  checkPwithsapid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checkcompactible/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // Check for already outbound items
  //7th point

  checkoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checkitem/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  // new outbound api's
  newapiforoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checkouterid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  deletepalletreleateddata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/deletepallet/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // for checking data already exists in outboundmain based on
  getdetailsforoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/getrecordsbyid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  getlocalstoragedata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      // .post(`${this.API_HOST}/getlocalstoredata/`, formdata)
      .post(`${this.API_HOST}/getlocalstoragedata/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  deletelocalstoragedata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      // .post(`${this.API_HOST}/getlocalstoredata/`, formdata)
      .post(`${this.API_HOST}/inboundmain/deleteinbound/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  saveoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/outbound/save/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  saveoutbound1(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/autoaccept/autoacceptsave/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  checkingouteridinpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/pallet/checkingouteridininbound/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  sapidchecking(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/outbound/sapid/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  sapidchecking1(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/sapidcheckone/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  sapidcheckinginalltables(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/checkrecord/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  insertingpartnerInboundData(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/partner/PartnerInboundMain/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  destinationuser(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/partner/destinationuser/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  stockacceptance(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/stockacceptance/checksapid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updateDestinationWHID(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/stockacceptance/updateDestinationWHID/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  inboundmainregister(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/reports/getrecordsbydate/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  OutBoundmainregister(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/reports/OutboundMainregister/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  Palletmainregister(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/reports/palletMainregister/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  UpdateIsaccepted(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/stockacceptance/updateOutBoundisone/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  uploadpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    // return this.http.post(`${this.API_HOST}/stockacceptance/uploadpallet/`,formdata)
    return this.http.post(`${this.API_HOST}/stockacceptance/uploadpalletdata/`,formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  uploadinboundmain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    // return this.http.post(`${this.API_HOST}/stockacceptance/uploadinboundmain/`,formdata)
    return this.http.post(`${this.API_HOST}/stockacceptance/uploadinboundmain/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  outboundcancelationdata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/reports/getoutboundmainbywhid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  deleteoutbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/reports/deleteoutbound/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // excess set-off
  getexcesssetoff(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessetoff/getrecordbysapid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updatepalletstnnumber(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessetoff/updatepalletstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updateinboundstnnumber(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessetoff/updateinboundstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  excessshort(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessshort/checkrtype/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  excessshortupdateinbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessshort/updateinboundrtype/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  excessshortupdatepallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/excessshort/updatepalletrtype/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // pallet breakage
  getpalletbreakagedata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/palletbreakage/getpalletsbypalletid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  deletepalletbreakagedata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/palletbreakage/deletepallet/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //end pallet breakage
  outboundresgetdetails(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/outbound/getrecordsbyid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //auto accept
  autoaccept(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/autoaccept/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }

  // get data of DtoMain
  GetDtoMain(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/DtoMain/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //get data of MaintoD
  GetMaintoD(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/MaintoD/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //update data DtoMain Inbound
  updateDtoMainInbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/updateDtoMainInbound/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //update data DtoMain Pallet
  updateDtoMainPallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/updateDtoMainPallet/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //update data MaintoD Inbound
  updateMaintoDinbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/updateMaintoDInbound/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //update data MaintoD Pallet
  updateMaintoDpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/updateMaintoDPallet/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  //flush stock
  flushstockstep1(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/flushstock/checkflushstock/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  flushstockstep2(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/flushstock/getflushdata/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updateinboundflush(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/flushstock/updateinbound/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updatepalletflush(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/flushstock/updatepallet/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  autoacceptouteridchecking(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/autoaccept/checkouterid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  daystasticks(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/daystatistics/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  //whreturns apis
  WHreturns(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/whreturns/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  WHreturnsSave(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/whreturns/Returnssave/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  updatestnininbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/whreturns/updateinbstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updatestnnumberinpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/whreturns/updatepalletstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  checksapinreturns(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/whreturns/checksapidintblreturnsmain/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  stockledger(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/storedprocedure/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  stockOpening(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/storedprocedure/stockopening/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  // search data

  searchdata(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/search/searchdata/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  // etod
  getPalletetod(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/EtoD/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  getinboundetod(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/EtoD/inbounddata/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  checkoutboundetod(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(
        `${this.API_HOST}/changertypeintools/EtoD/outboundchecking/`,
        formdata
      )
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updatepalletetod(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/EtoD/updatepallet/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  updateinboundetod(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/changertypeintools/EtoD/updateinbound/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  dcidc(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/DCIDC/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  dcidcchecksapinreturns(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/DCIDC/checksapidintblreturnsmain/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  dcidcWHreturnsSave(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http.post(`${this.API_HOST}/DCIDC/Returnssave/`, formdata).pipe(
      map((res) => res),
      catchError(this.errorHandler)
    );
  }
  deidcupdatestnnumberinpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/DCIDC/updatepalletstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  dcidcupdatestnininbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/DCIDC/updateinbstn/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  dcidc1updatestnininbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/DCIDC/updateinbstndirect/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  deidc1updatestnnumberinpallet(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/DCIDC/updatepalletstndirect/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }

  // replacements
  replacementschecksapid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/checksapid/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  replacementsOutBoundDetails(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/OutBoundDetails/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  replacementsouterid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/OuterIdValidation/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  replacementsreplacements(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/Replacements/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  replacementsinbound(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/InBound/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  replacementsfinditemid(formdata) {
    const reqHeader = new HttpHeaders();
    reqHeader.append('Content-Type', 'application/json');
    return this.http
      .post(`${this.API_HOST}/replacements/inbounddetailsfecth/`, formdata)
      .pipe(
        map((res) => res),
        catchError(this.errorHandler)
      );
  }
  errorHandler(error: Response) {
    console.log('RESULT:::', error);
    return throwError(error);
  }
}
