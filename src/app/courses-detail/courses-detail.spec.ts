import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursesDetail } from './courses-detail';

describe('CoursesDetail', () => {
  let component: CoursesDetail;
  let fixture: ComponentFixture<CoursesDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoursesDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
