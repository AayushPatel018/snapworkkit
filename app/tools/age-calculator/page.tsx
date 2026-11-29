"use client";

import React, { useMemo, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { getRelatedTools } from "@/app/lib/toolRegistry";

export interface AgeResult {
  years: number;
  months: number;
  days: number;
}

function calculateAgeFromDate(birthDateStr: string): AgeResult | null {
  if (!birthDateStr) return null;
  const dob = new Date(birthDateStr);
  if (Number.isNaN(dob.getTime())) return null;

  const now = new Date();
  if (dob > now) return null;

  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
  };
}

export default function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState<string>("");

  const age = useMemo(() => calculateAgeFromDate(birthDate), [birthDate]);

  return (
    <ToolShell
      title="Age Calculator"
      description="Calculate your exact age in years, months, and days from your date of birth."
      category="Student Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Student Tools" },
        { label: "Age Calculator" },
      ]}
      relatedTools={getRelatedTools("/tools/age-calculator", 3)}
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="dob-input" className="block text-sm font-bold text-slate-800">
            Date of Birth
          </label>
          <input
            id="dob-input"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="min-h-[44px] w-full sm:w-64 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
          />
        </div>

        {age && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm font-bold text-slate-900">
            {age.years} Years, {age.months} Months, {age.days} Days
          </div>
        )}
      </div>
    </ToolShell>
  );
}