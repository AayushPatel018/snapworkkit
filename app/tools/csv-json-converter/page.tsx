"use client";

import React, { useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { ActionButton, AlertBox, ToastNotice } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

function parseCsvLine(line: string): string[] {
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
}

function convertCsvToJson(csvText: string): string {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    throw new Error("Provide a header row and at least one data row in CSV.");
  }

  const headers = parseCsvLine(lines[0]);
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCsvLine(lines[i]);
    const rowObj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      const key = header || `column_${idx + 1}`;
      rowObj[key] = values[idx] ?? "";
    });
    rows.push(rowObj);
  }

  return JSON.stringify(rows, null, 2);
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function convertJsonToCsv(jsonText: string): string {
  const parsed: unknown = JSON.parse(jsonText);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Provide a non-empty JSON array of objects to convert to CSV.");
  }

  const headerSet = new Set<string>();
  const records: Array<Record<string, unknown>> = [];

  for (const item of parsed) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      throw new Error("Every element in the JSON array must be an object.");
    }
    const obj = item as Record<string, unknown>;
    records.push(obj);
    Object.keys(obj).forEach((key) => headerSet.add(key));
  }

  const headers = Array.from(headerSet);
  const headerLine = headers.map(escapeCsvCell).join(",");
  const dataLines = records.map((rec) =>
    headers.map((h) => escapeCsvCell(rec[h])).join(",")
  );

  return [headerLine, ...dataLines].join("\n");
}

const SAMPLE_CSV = `subject,credits,grade_point
Data Structures,4,9
Operating Systems,4,8
DBMS,3,9`;

export default function CsvJsonConverterPage() {
  const [sourceText, setSourceText] = useState<string>(SAMPLE_CSV);
  const [outputText, setOutputText] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCsvToJson = () => {
    setErrorMsg(null);
    try {
      const jsonOut = convertCsvToJson(sourceText);
      setOutputText(jsonOut);
    } catch (err) {
      setOutputText("");
      setErrorMsg(err instanceof Error ? err.message : "Invalid CSV input.");
    }
  };

  const handleJsonToCsv = () => {
    setErrorMsg(null);
    try {
      const csvOut = convertJsonToCsv(sourceText);
      setOutputText(csvOut);
    } catch (err) {
      setOutputText("");
      setErrorMsg(err instanceof Error ? err.message : "Invalid JSON array input.");
    }
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setToastMsg("Converted output copied to clipboard.");
    } catch {
      setToastMsg("Unable to copy automatically.");
    }
  };

  return (
    <ToolShell
      title="CSV ↔ JSON Converter"
      description="Convert CSV tables to formatted JSON arrays or JSON object arrays back to CSV directly in your browser."
      category="Developer Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Developer Tools" },
        { label: "CSV ↔ JSON Converter" },
      ]}
      relatedTools={getRelatedTools("/tools/csv-json-converter", 3)}
      guideSection={
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Converting Between CSV and JSON
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Paste comma-separated values with a header row to generate formatted JSON, or paste a
            JSON array of objects to export clean CSV rows without sending data to a server.
          </p>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">Are commas inside quoted CSV cells handled?</p>
            <p>Yes. Quoted fields containing commas or escaped double quotes are parsed cleanly.</p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="csv-json-input" className="block text-sm font-bold text-slate-800">
            Input Data (CSV or JSON Array)
          </label>
          <textarea
            id="csv-json-input"
            rows={7}
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 p-3.5 font-mono text-xs sm:text-sm text-slate-900"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <ActionButton type="button" variant="primary" onClick={handleCsvToJson}>
            Convert CSV → JSON
          </ActionButton>
          <ActionButton type="button" variant="secondary" onClick={handleJsonToCsv}>
            Convert JSON → CSV
          </ActionButton>
          <ActionButton
            type="button"
            variant="ghost"
            onClick={() => {
              setSourceText("");
              setOutputText("");
              setErrorMsg(null);
            }}
          >
            Clear
          </ActionButton>
        </div>

        {errorMsg && <AlertBox tone="error" message={errorMsg} />}

        {outputText && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="csv-json-output" className="text-sm font-bold text-slate-800">
                Converted Output
              </label>
              <ActionButton type="button" variant="secondary" onClick={handleCopy}>
                Copy Output
              </ActionButton>
            </div>
            <textarea
              id="csv-json-output"
              rows={8}
              readOnly
              value={outputText}
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 font-mono text-xs sm:text-sm text-slate-900"
            />
          </div>
        )}
      </div>

      <ToastNotice message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </ToolShell>
  );
}