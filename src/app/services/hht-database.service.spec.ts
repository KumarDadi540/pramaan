import { TestBed } from '@angular/core/testing';

import { HhtDatabaseService } from './hht-database.service';

describe('HhtDatabaseService', () => {
  let service: HhtDatabaseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HhtDatabaseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
