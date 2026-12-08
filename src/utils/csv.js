const escapeValue = (value) => {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

export const buildCsv = (headers, rows) => [
  headers.map(escapeValue).join(';'),
  ...rows.map((row) => row.map(escapeValue).join(';')),
].join('\r\n');

export const downloadCsv = (filename, headers, rows) => {
  // El BOM hace que Excel reconozca los acentos correctamente.
  const blob = new Blob([`\uFEFF${buildCsv(headers, rows)}`], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
