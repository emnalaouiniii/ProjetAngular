import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ConferenceDetails } from './conference-details';

describe('ConferenceDetails', () => {
  let component: ConferenceDetails;
  let fixture: ComponentFixture<ConferenceDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceDetails],
      providers: [provideRouter([])], // nécessaire pour routerLink
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceDetails);
    component = fixture.componentInstance;
    // input obligatoire : on lui donne une conférence de test
    fixture.componentRef.setInput('conference', {
      id: 1,
      title: 'Ancienne Conference',
      description: 'Test',
      date: new Date(2026, 7, 15),
      place: 'Tunis',
      maxParticipants: 80,
      nbParticipants: 76,
    });
    await fixture.whenStable();
  });

  it('should display the conference', () => {
    expect(fixture.nativeElement.textContent).toContain('ANCIENNE CONFERENCE');
    expect(component.placesRestantes()).toBe(4);
  });
});
