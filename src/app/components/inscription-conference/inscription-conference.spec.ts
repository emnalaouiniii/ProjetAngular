import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { InscriptionConference } from './inscription-conference';

describe('InscriptionConference', () => {
  let component: InscriptionConference;
  let fixture: ComponentFixture<InscriptionConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionConference],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(InscriptionConference);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('title', 'Ancienne Conference');
    await fixture.whenStable();
  });

  it('should display id and title from the URL', () => {
    expect(fixture.nativeElement.textContent).toContain('1 - Ancienne Conference');
  });
});
