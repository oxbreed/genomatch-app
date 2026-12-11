import { describe, expect, it } from 'vitest';
import {
  EDUCATION_ATTRIBUTION,
  EDUCATION_FOOTER,
  GENOTYPE_EDUCATION_CARDS,
  WHO_AFRICA_URL,
  WHO_FACT_SHEET_URL,
} from './genotypeEducation';

const text = [
  EDUCATION_ATTRIBUTION,
  EDUCATION_FOOTER,
  ...GENOTYPE_EDUCATION_CARDS.flatMap((card) => [card.title, card.body, card.sourceLabel, card.sourceUrl]),
].join('\n');

describe('genotype education sources', () => {
  it('does not cite the NHS', () => {
    expect(text).not.toMatch(/NHS/i);
    expect(text).not.toContain('nhs.uk');
    expect(text).not.toMatch(/National Health Service/);
    expect(text).not.toContain('England');
  });

  it('keeps WHO African-region figures on the Africa page', () => {
    const africa = GENOTYPE_EDUCATION_CARDS.find((card) => card.id === 'africa');
    expect(africa?.sourceUrl).toBe(WHO_AFRICA_URL);
    expect(africa?.body).toContain('5%');
    expect(africa?.body).toContain('300,000');
    expect(africa?.body).toContain('20% to 30%');
    expect(africa?.body).toContain('45%');
  });

  it('keeps the 2021 global figures on the fact sheet', () => {
    const births = GENOTYPE_EDUCATION_CARDS.find((card) => card.id === 'births');
    expect(births?.sourceUrl).toBe(WHO_FACT_SHEET_URL);
    expect(births?.body).toContain('7.74 million');
    expect(births?.body).toContain('515,000');
    expect(births?.body).toContain('80%');
  });

  it('says GenoMatch is not endorsed by WHO', () => {
    expect(EDUCATION_ATTRIBUTION).toContain('not affiliated with or endorsed by WHO');
  });
});
