// Turns rows into CSV text that opens correctly in Excel, LibreOffice and Google Sheets

function escapeCell(value) {
  let text = value === null || value === undefined ? "" : String(value);

  // Stop spreadsheet apps from running user-typed text like "=HYPERLINK(...)" as a formula
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  if (/[",\r\n]/.test(text)) {
    text = `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function toCsv(headers, rows) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(","));
  // BOM so Excel reads UTF-8 characters correctly
  return "\uFEFF" + lines.join("\r\n") + "\r\n";
}
