import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaygroundRxjsComponent } from './playground-rxjs.component';

describe('PlaygroundRxjsComponent', () => {
  let component: PlaygroundRxjsComponent;
  let fixture: ComponentFixture<PlaygroundRxjsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaygroundRxjsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaygroundRxjsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
