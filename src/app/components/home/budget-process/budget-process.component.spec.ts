import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetProcessComponent } from './budget-process.component';

describe('BudgetProcessComponent', () => {
  let component: BudgetProcessComponent;
  let fixture: ComponentFixture<BudgetProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetProcessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BudgetProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
