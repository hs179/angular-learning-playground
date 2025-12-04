import { TestBed } from '@angular/core/testing';

import { GatewaycallService } from './gatewaycall.service';

describe('GatewaycallService', () => {
  let service: GatewaycallService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GatewaycallService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
