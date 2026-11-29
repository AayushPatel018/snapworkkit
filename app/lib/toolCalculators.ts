export interface PercentageResult {
  percentage: number;
}

export function calculateMarksPercentage(
  obtained: number,
  total: number
): PercentageResult | null {
  if (!Number.isFinite(obtained) || !Number.isFinite(total) || total <= 0 || obtained < 0) {
    return null;
  }
  return {
    percentage: Number(((obtained / total) * 100).toFixed(2)),
  };
}

export function calculatePercentageOfValue(
  percent: number,
  baseValue: number
): number | null {
  if (!Number.isFinite(percent) || !Number.isFinite(baseValue)) {
    return null;
  }
  return Number(((percent / 100) * baseValue).toFixed(2));
}

export function parsePageRangeExpression(input: string, totalPages: number): number[] {
  if (!Number.isInteger(totalPages) || totalPages <= 0) return [];
  const result = new Set<number>();
  const parts = input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const [startRaw, endRaw] = part.split("-").map((n) => Number(n.trim()));
      if (!Number.isInteger(startRaw) || !Number.isInteger(endRaw)) continue;
      const start = Math.max(1, Math.min(startRaw, endRaw));
      const end = Math.min(totalPages, Math.max(startRaw, endRaw));
      for (let p = start; p <= end; p++) {
        result.add(p - 1);
      }
    } else {
      const pageNum = Number(part);
      if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
        result.add(pageNum - 1);
      }
    }
  }

  return Array.from(result).sort((a, b) => a - b);
}

export function csvToJsonArray(csvText: string): string {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    throw new Error("Provide a header row and at least one data row in CSV.");
  }

  const parseLine = (line: string): string[] => {
    const fields: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const next = line[i + 1];

      if (ch === '"' && inQuotes && next === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        fields.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    fields.push(current.trim());
    return fields;
  };

  const headers = parseLine(lines[0]);
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseLine(lines[i]);
    const rowObj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      const key = header || `column_${idx + 1}`;
      rowObj[key] = values[idx] ?? "";
    });
    rows.push(rowObj);
  }

  return JSON.stringify(rows, null, 2);
}