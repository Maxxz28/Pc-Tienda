const escapeValue = (value) => {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

export const downloadCsv = (filename, headers, rows) => {
  const lines = [
    headers.map(escapeValue).join(';'),
    ...rows.map((row) => row.map(escapeValue).join(';')),
  ];

  // El BOM hace que Excel reconozca los acentos correctamente.
  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], {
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
