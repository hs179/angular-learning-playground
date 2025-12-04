import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropdownPlaygroundComponent } from './dropdown-playground.component';

describe('DropdownPlaygroundComponent', () => {
  let component: DropdownPlaygroundComponent;
  let fixture: ComponentFixture<DropdownPlaygroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropdownPlaygroundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DropdownPlaygroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
