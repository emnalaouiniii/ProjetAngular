import { TestBed } from '@angular/core/testing';

import { ConfService } from './conf-service';

describe('ConfService', () => {
  let service: ConfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return only upcoming conferences', () => {
    const titles = service.getUpcomingConferences().map((c) => c.title);
    expect(titles).not.toContain('TypeScript Day');
    expect(titles.length).toBe(3);
  });

  it('should not register when the conference is full', () => {
    const full = service.getConferenceById(3)!;
    expect(service.register(full)).toBe(false);
    expect(full.nbParticipants).toBe(50);
  });
});
