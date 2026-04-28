import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { DcOrIdcreturnsPage } from './dc-or-idcreturns.page';

describe('DcOrIdcreturnsPage', () => {
  let component: DcOrIdcreturnsPage;
  let fixture: ComponentFixture<DcOrIdcreturnsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DcOrIdcreturnsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(DcOrIdcreturnsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
