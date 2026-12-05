import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoDescriptionComponent } from './demo-description.component';

describe('DemoDescriptionComponent', () => {
  let component: DemoDescriptionComponent;
  let fixture: ComponentFixture<DemoDescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DemoDescriptionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoDescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
