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

  it('should not return past conferences', () => {
    const titles = service.getUpcomingConferences().map((c) => c.title);
    expect(titles).not.toContain('Ancienne Conference');
  });

  it('should add a participant when registering', () => {
    const conf = service.getConferenceById(2)!;
    const before = conf.nbParticipants;
    expect(service.register(conf)).toBe(true);
    expect(conf.nbParticipants).toBe(before + 1);
  });
});
