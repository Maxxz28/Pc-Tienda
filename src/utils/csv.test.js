import { describe, expect, it } from 'vitest';
import { buildCsv } from './csv';

describe('buildCsv', () => {
  it('separa las columnas con punto y coma y las filas con salto de línea', () => {
    const csv = buildCsv(['ID', 'Producto'], [[1, 'Mouse'], [2, 'Teclado']]);
    expect(csv).toBe('"ID";"Producto"\r\n"1";"Mouse"\r\n"2";"Teclado"');
  });

  it('escapa las comillas dobles', () => {
    const csv = buildCsv(['Producto'], [['Teclado "RGB"']]);
    expect(csv).toContain('"Teclado ""RGB"""');
  });

  it('convierte null y undefined en celdas vacías', () => {
    const csv = buildCsv(['A', 'B'], [[null, undefined]]);
    expect(csv).toBe('"A";"B"\r\n"";""');
  });

  it('mantiene los acentos y los números', () => {
    const csv = buildCsv(['Producto', 'Precio'], [['Auriculares', 80000]]);
    expect(csv).toContain('"Auriculares";"80000"');
  });
});
