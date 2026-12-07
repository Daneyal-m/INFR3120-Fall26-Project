//import angular
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';

//test suite for the home component
describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  //runs before tests to set up the component
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  //check the component is create successful
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});