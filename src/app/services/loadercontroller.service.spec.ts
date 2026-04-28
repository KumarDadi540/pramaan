import { TestBed } from '@angular/core/testing';

import { LoadercontrollerService } from './loadercontroller.service';

describe('LoadercontrollerService', () => {
  let service: LoadercontrollerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoadercontrollerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
