import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomEncomendasPageComponent } from './custom-encomendas-page.component';

describe('CustomEncomendasPageComponent', () => {
  let component: CustomEncomendasPageComponent;
  let fixture: ComponentFixture<CustomEncomendasPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomEncomendasPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomEncomendasPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
