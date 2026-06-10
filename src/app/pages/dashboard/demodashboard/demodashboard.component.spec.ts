import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemodashboardComponent } from './demodashboard.component';

describe('DemodashboardComponent', () => {
  let component: DemodashboardComponent;
  let fixture: ComponentFixture<DemodashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemodashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemodashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
