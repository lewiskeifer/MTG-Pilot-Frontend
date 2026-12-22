import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { DeckService } from './deck.service';

describe('DeckService', () => {
  let service: DeckService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(DeckService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function addressFor(cardName: string): string {
    service.getVersionsByCardName(cardName).subscribe();
    const request = http.expectOne(() => true).request;
    return request.urlWithParams.split('/sets/')[1];
  }

  it('looks a split card up by its first half', () => {
    expect(addressFor('Dusk // Dawn')).toBe('Dusk');
  });

  it('encodes the rest of a name', () => {
    expect(addressFor("Omnath, Locus of Mana")).toBe('Omnath%2C%20Locus%20of%20Mana');
    expect(addressFor('Who?')).toBe('Who%3F');
  });

  // The form reports null when it is cleared, and an error here would end its subscription
  it('copes with no name', () => {
    expect(addressFor(null as any)).toBe('null');
  });
});
