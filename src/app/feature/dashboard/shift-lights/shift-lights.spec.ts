import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShiftLights } from './shift-lights';

describe('ShiftLights', () => {
  let component: ShiftLights;
  let fixture: ComponentFixture<ShiftLights>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShiftLights],
    }).compileComponents();

    fixture = TestBed.createComponent(ShiftLights);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
