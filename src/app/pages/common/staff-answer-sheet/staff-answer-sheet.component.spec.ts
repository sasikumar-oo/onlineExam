import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffAnswerSheetComponent } from './staff-answer-sheet.component';

describe('StaffAnswerSheetComponent', () => {
  let component: StaffAnswerSheetComponent;
  let fixture: ComponentFixture<StaffAnswerSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffAnswerSheetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffAnswerSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
