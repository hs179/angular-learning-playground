import { TestBed } from '@angular/core/testing';

import { CoffeeStateService } from './coffee-state.service';

describe('CoffeeStateService', () => {
  let service: CoffeeStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoffeeStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
