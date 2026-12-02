import { describe, expect, it } from 'vitest';
import { declineName, guessGender, type Case, type Gender } from '../src/utils/inflect';

describe('declineName', () => {
  it.each<[string, Gender, Case, string]>([
    ['Anna Nowak', 'f', 'acc', 'Annę Nowak'],
    ['Jan Kowalski', 'm', 'acc', 'Jana Kowalskiego'],
    ['Anna Kowalska', 'f', 'ins', 'Anną Kowalską'],
    ['Marek Mazur', 'm', 'loc', 'Marku Mazurze'],
    ['Paweł Wójcik', 'm', 'gen', 'Pawła Wójcika'],
    ['Maria Zielińska', 'f', 'dat', 'Marii Zielińskiej'],
    ['Agnieszka Wiśniewska', 'f', 'acc', 'Agnieszkę Wiśniewską'],
    ['Piotr Wiśniewski', 'm', 'acc', 'Piotra Wiśniewskiego'],
    ['Basia Kowalska', 'f', 'gen', 'Basi Kowalskiej'],
    ['Jerzy Nowak', 'm', 'acc', 'Jerzego Nowaka'],
    ['Anna Kowalska-Nowak', 'f', 'acc', 'Annę Kowalską-Nowak'],
    ['Jan von Braun', 'm', 'acc', 'Jana von Brauna'],
    ['JAN KOWALSKI', 'm', 'acc', 'JANA KOWALSKIEGO'],
    ['jan kowalski', 'm', 'acc', 'jana kowalskiego'],
  ])('%s (%s, %s) → %s', (name, gender, grammaticalCase, expected) => {
    expect(declineName(name, gender, grammaticalCase)).toBe(expected);
  });
});

describe('guessGender', () => {
  it.each([
    ['Anna Nowak', 'f'],
    ['Jan Kowalski', 'm'],
    ['Kuba Nowak', 'm'], // wyjątek: imię męskie na -a
    ['', 'm'],
  ])('%s → %s', (name, expected) => {
    expect(guessGender(name)).toBe(expected);
  });
});