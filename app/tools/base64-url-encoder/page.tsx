"use client";

import React, { useRef, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { ActionButton, AlertBox } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type EncoderMode = "base64" | "url" | "file-base64";

function encodeUtf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeBase64ToUtf8(base64: string): string {
  const clean = base64.trim().replace(/^data:[^;]+;base64,/, "");
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export default function Base64UrlEncoderPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [mode, setMode] = useState<EncoderMode>("base64");
  const [inputText, setInputText] = useState<string>(
    '{"project":"SnapWorkKit","privacy":"100% browser-based"}'
  );
  const [outputText, setOutputText] = useState<string>("");
  const [fileSummary, setFileSummary] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleEncode = () => {
    setErrorMessage(null);
    setCopied(false);
    try {
      if (mode === "base64") {
        setOutputText(encodeUtf8ToBase64(inputText));
      } else if (mode === "url") {
        setOutputText(encodeURIComponent(inputText));
      }
    } catch {
      setErrorMessage("Unable to encode the provided text. Please check your input.");
    }
  };

  const handleDecode = () => {
    setErrorMessage(null);
    setCopied(false);
    try {
      if (mode === "base64") {
        setOutputText(decodeBase64ToUtf8(inputText));
      } else if (mode === "url") {
        setOutputText(decodeURIComponent(inputText.trim()));
      }
    } catch {
      setErrorMessage(
        mode === "base64"
          ? "Invalid Base64 string. Verify there are no missing characters or invalid symbols."
          : "Invalid URL-encoded string. Check for incomplete % escape sequences."
      );
    }
  };

  const handleFileChange = (files: FileList | null) => {
    setErrorMessage(null);
    setCopied(false);
    const file = files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Please select a file smaller than 5 MB for Base64 conversion.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setOutputText(reader.result);
        setFileSummary(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
      }
    };
    reader.onerror = () => {
      setErrorMessage("Failed to read the selected file.");
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setErrorMessage("Clipboard copy failed. Select the output text manually to copy.");
    }
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setFileSummary("");
    setErrorMessage(null);
    setCopied(false);
  };

  return (
    <ToolShell
      title="Base64 & URL Encoder / Decoder"
      description="Encode or decode UTF-8 text, URL query parameters, and files to Base64 Data URIs locally in your browser."
      category="Developer Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Developer Tools" },
        { label: "Base64 & URL Encoder" },
      ]}
      relatedTools={getRelatedTools("/tools/base64-url-encoder", 3)}
      guideSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Use Base64 &amp; URL Encoding Safely
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <li>Choose Base64 Text, URL Encode/Decode, or File to Base64 Data URI mode.</li>
            <li>Paste your text, token payload, or query string (or upload a file up to 5 MB).</li>
            <li>Click Encode or Decode and copy the instant result with one click.</li>
          </ol>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">
              Does this tool support Unicode emojis and non-English characters?
            </p>
            <p>
              Yes. Unlike basic <code>btoa()</code> implementations that fail on Unicode, this
              encoder converts strings via <code>TextEncoder</code> UTF-8 bytes before encoding.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Mode Switcher */}
        <div role="tablist" aria-label="Encoding mode" className="flex flex-wrap gap-2">
          {[
            { id: "base64" as const, label: "Base64 Text" },
            { id: "url" as const, label: "URL Encode / Decode" },
            { id: "file-base64" as const, label: "File / Image to Base64" },
          ].map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(tab.id);
                  setErrorMessage(null);
                  setOutputText("");
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Input Section */}
        {mode === "file-base64" ? (
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30 px-5 py-8 text-center transition cursor-pointer flex flex-col items-center justify-center gap-2"
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={(e) => {
                handleFileChange(e.target.files);
                e.target.value = "";
              }}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white text-lg font-bold"
            >
              +
            </span>
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              {fileSummary || "Choose an image, SVG, font, or file (max 5 MB)"}
            </p>
            <p className="text-xs text-slate-600">
              Generates a ready-to-embed Base64 Data URI locally in your browser
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor="encoder-input" className="block text-xs font-bold text-slate-700">
              Input Text
            </label>
            <textarea
              id="encoder-input"
              rows={5}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                mode === "base64"
                  ? "Paste plain text to encode or Base64 string to decode..."
                  : "Paste URL, query parameter, or encoded string..."
              }
              className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 font-mono text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
        )}

        {errorMessage && <AlertBox tone="error" message={errorMessage} />}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {mode !== "file-base64" && (
            <>
              <ActionButton type="button" onClick={handleEncode}>
                {mode === "base64" ? "Encode to Base64" : "Encode URL"}
              </ActionButton>
              <button
                type="button"
                onClick={handleDecode}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-sm font-bold text-slate-800 transition cursor-pointer"
              >
                {mode === "base64" ? "Decode from Base64" : "Decode URL"}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={handleClear}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-bold text-slate-700 transition cursor-pointer"
          >
            Clear
          </button>
        </div>

        {/* Output Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="encoder-output" className="block text-xs font-bold text-slate-700">
              Result Output
            </label>
            <button
              type="button"
              disabled={!outputText}
              onClick={() => void handleCopy()}
              className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 text-xs font-bold text-slate-800 transition cursor-pointer"
            >
              {copied ? "Copied!" : "Copy Result"}
            </button>
          </div>
          <textarea
            id="encoder-output"
            readOnly
            rows={5}
            value={outputText}
            placeholder="Your encoded or decoded result will appear here..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs sm:text-sm text-slate-900"
          />
        </div>
      </div>
    </ToolShell>
  );
}