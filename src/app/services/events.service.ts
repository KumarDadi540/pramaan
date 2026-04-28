import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventsService {

  private Subject = new Subject<any>();
  getObservable(): Subject<any> {
    return this.Subject;
  }
  publishSomeData(data: any) {
    this.Subject.next(data);
  }
}
