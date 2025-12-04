import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyUlTableComponent } from './my-ul-table.component';

describe('MyUlTableComponent', () => {
  let component: MyUlTableComponent;
  let fixture: ComponentFixture<MyUlTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyUlTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyUlTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
