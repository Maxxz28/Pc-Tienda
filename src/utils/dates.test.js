import { describe, expect, it } from 'vitest';
import { formatDate, formatDateTime, toDate } from './dates';

describe('toDate', () => {
  it('devuelve null para valores vacíos', () => {
    expect(toDate(null)).toBeNull();
    expect(toDate(undefined)).toBeNull();
    expect(toDate('')).toBeNull();
  });

  it('mantiene las instancias de Date', () => {
    const date = new Date(2026, 11, 7);
    expect(toDate(date)).toBe(date);
  });

  it('convierte los Timestamp de Firestore', () => {
    const date = new Date(2026, 11, 7, 15, 30);
    expect(toDate({ toDate: () => date })).toBe(date);
  });

  it('convierte strings con formato de fecha', () => {
    const result = toDate('2026-12-07T15:30:00');
    expect(result).toBeInstanceOf(Date);
    expect(result.getFullYear()).toBe(2026);
  });
});

describe('formatDate', () => {
  it('devuelve un guion para valores inválidos', () => {
    expect(formatDate(null)).toBe('-');
    expect(formatDate('no-es-fecha')).toBe('-');
  });

  it('formatea la fecha sin la hora', () => {
    expect(formatDate(new Date(2026, 11, 7, 15, 30))).toBe('07/12/2026');
  });
});

describe('formatDateTime', () => {
  it('devuelve un guion para valores inválidos', () => {
    expect(formatDateTime('no-es-fecha')).toBe('-');
  });

  it('incluye la fecha y la hora', () => {
    const result = formatDateTime(new Date(2026, 11, 7, 15, 30));
    expect(result).toContain('07/12/2026');
    expect(result).toContain('03:30');
  });
});
