import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreHeroComponent } from './store-hero.component';

describe('StoreHeroComponent', () => {
  let component: StoreHeroComponent;
  let fixture: ComponentFixture<StoreHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoreHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
