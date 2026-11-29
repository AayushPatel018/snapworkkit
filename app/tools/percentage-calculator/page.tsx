"use client";

import React, { useMemo, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { ActionButton, SurfaceCard, ToastNotice } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";
import {
  calculateMarksPercentage,
  calculatePercentageOfValue,
} from "@/app/lib/toolCalculators";

export default function PercentageCalculatorPage() {
  const [obtainedMarks, setObtainedMarks] = useState<string>("420");
  const [totalMarks, setTotalMarks] = useState<string>("500");

  const [percentValue, setPercentValue] = useState<string>("15");
  const [baseAmount, setBaseAmount] = useState<string>("2500");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const marksResult = useMemo(() => {
    const obtained = Number(obtainedMarks.trim());
    const total = Number(totalMarks.trim());
    if (obtainedMarks.trim() === "" || totalMarks.trim() === "") return null;
    return calculateMarksPercentage(obtained, total);
  }, [obtainedMarks, totalMarks]);

  const ofResult = useMemo(() => {
    const pct = Number(percentValue.trim());
    const base = Number(baseAmount.trim());
    if (percentValue.trim() === "" || baseAmount.trim() === "") return null;
    return calculatePercentageOfValue(pct, base);
  }, [percentValue, baseAmount]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(`${label} copied to clipboard.`);
    } catch {
      setToastMessage("Unable to copy automatically on this browser.");
    }
  };

  return (
    <ToolShell
      title="Marks & Percentage Calculator"
      description="Calculate exam percentage from obtained and total marks, or find a percentage of any number for forms, budgets, and study targets."
      category="Student Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Student Tools" },
        { label: "Percentage Calculator" },
      ]}
      relatedTools={getRelatedTools("/tools/percentage-calculator", 3)}
      guideSection={
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How Percentage Calculations Work
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Exam percentage is computed as (Obtained Marks ÷ Total Marks) × 100. Use the second
            card to find a percentage value of any total such as a target score or budget amount.
          </p>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">
              Can I use decimal marks such as 78.5 out of 100?
            </p>
            <p>Yes. Both integer and decimal values are supported.</p>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Marks to Percentage */}
        <SurfaceCard className="p-5 space-y-4 bg-slate-50/50">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Exam Marks Percentage
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="obtained-marks" className="block text-xs font-bold text-slate-700">
                Obtained Marks
              </label>
              <input
                id="obtained-marks"
                type="text"
                inputMode="decimal"
                value={obtainedMarks}
                onChange={(e) => setObtainedMarks(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="total-marks" className="block text-xs font-bold text-slate-700">
                Total Marks
              </label>
              <input
                id="total-marks"
                type="text"
                inputMode="decimal"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-blue-700">Calculated Percentage</span>
              <span className="text-2xl font-extrabold text-slate-900">
                {marksResult !== null
                  ? `${marksResult.percentage.toFixed(2)}%`
                  : "Enter valid marks"}
              </span>
            </div>
            {marksResult !== null && (
              <ActionButton
                type="button"
                variant="secondary"
                onClick={() =>
                  copyText(`${marksResult.percentage.toFixed(2)}%`, "Percentage")
                }
              >
                Copy
              </ActionButton>
            )}
          </div>
        </SurfaceCard>

        {/* Card 2: X% of Y */}
        <SurfaceCard className="p-5 space-y-4 bg-slate-50/50">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Percentage of a Number
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="percent-input" className="block text-xs font-bold text-slate-700">
                Percentage (%)
              </label>
              <input
                id="percent-input"
                type="text"
                inputMode="decimal"
                value={percentValue}
                onChange={(e) => setPercentValue(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="base-input" className="block text-xs font-bold text-slate-700">
                Of Value
              </label>
              <input
                id="base-input"
                type="text"
                inputMode="decimal"
                value={baseAmount}
                onChange={(e) => setBaseAmount(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold text-emerald-800">Result</span>
              <span className="text-2xl font-extrabold text-slate-900">
                {ofResult !== null ? ofResult.toFixed(2) : "Enter valid numbers"}
              </span>
            </div>
            {ofResult !== null && (
              <ActionButton
                type="button"
                variant="secondary"
                onClick={() => copyText(ofResult.toFixed(2), "Result")}
              >
                Copy
              </ActionButton>
            )}
          </div>
        </SurfaceCard>
      </div>

      <ToastNotice message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </ToolShell>
  );
}