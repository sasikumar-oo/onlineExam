import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswersheetEnterMarkComponent } from './answersheet-enter-mark.component';

describe('AnswersheetEnterMarkComponent', () => {
  let component: AnswersheetEnterMarkComponent;
  let fixture: ComponentFixture<AnswersheetEnterMarkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnswersheetEnterMarkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnswersheetEnterMarkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
