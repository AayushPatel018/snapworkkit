"use client";

import React, { useMemo, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { SurfaceCard } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type FinanceTab = "emi" | "gst" | "sip";

function formatInr(amount: number): string {
  if (!Number.isFinite(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export default function FinancialCalculatorPage() {
  const [activeTab, setActiveTab] = useState<FinanceTab>("emi");

  // EMI State
  const [loanAmount, setLoanAmount] = useState<number>(500000);
  const [annualRate, setAnnualRate] = useState<number>(9.5);
  const [tenureYears, setTenureYears] = useState<number>(5);

  // GST State
  const [gstBaseAmount, setGstBaseAmount] = useState<number>(10000);
  const [gstSlab, setGstSlab] = useState<number>(18);
  const [gstMode, setGstMode] = useState<"exclusive" | "inclusive">("exclusive");

  // SIP State
  const [monthlySip, setMonthlySip] = useState<number>(5000);
  const [expectedReturn, setExpectedReturn] = useState<number>(12);
  const [sipYears, setSipYears] = useState<number>(10);

  const emiResult = useMemo(() => {
    const p = Math.max(0, loanAmount);
    const r = Math.max(0, annualRate) / 12 / 100;
    const n = Math.max(1, Math.round(tenureYears * 12));

    if (p === 0) {
      return { emi: 0, totalInterest: 0, totalPayable: 0 };
    }
    if (r === 0) {
      return { emi: p / n, totalInterest: 0, totalPayable: p };
    }

    const factor = Math.pow(1 + r, n);
    const emi = (p * r * factor) / (factor - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - p;
    return { emi, totalInterest, totalPayable };
  }, [loanAmount, annualRate, tenureYears]);

  const gstResult = useMemo(() => {
    const amt = Math.max(0, gstBaseAmount);
    const rate = Math.max(0, gstSlab);

    if (gstMode === "exclusive") {
      const gstAmount = (amt * rate) / 100;
      const netAmount = amt;
      const totalAmount = amt + gstAmount;
      return { netAmount, gstAmount, cgst: gstAmount / 2, sgst: gstAmount / 2, totalAmount };
    } else {
      const netAmount = amt / (1 + rate / 100);
      const gstAmount = amt - netAmount;
      const totalAmount = amt;
      return { netAmount, gstAmount, cgst: gstAmount / 2, sgst: gstAmount / 2, totalAmount };
    }
  }, [gstBaseAmount, gstSlab, gstMode]);

  const sipResult = useMemo(() => {
    const p = Math.max(0, monthlySip);
    const r = Math.max(0, expectedReturn) / 12 / 100;
    const n = Math.max(1, Math.round(sipYears * 12));
    const invested = p * n;

    if (p === 0) {
      return { invested: 0, estReturns: 0, totalValue: 0 };
    }
    if (r === 0) {
      return { invested, estReturns: 0, totalValue: invested };
    }

    const totalValue = p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const estReturns = Math.max(0, totalValue - invested);
    return { invested, estReturns, totalValue };
  }, [monthlySip, expectedReturn, sipYears]);

  return (
    <ToolShell
      title="EMI, GST & SIP Financial Calculator"
      description="Calculate monthly loan EMI, split GST (CGST + SGST), and estimate SIP mutual fund returns instantly in your browser."
      category="Student Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Student Tools" },
        { label: "EMI, GST & SIP Calculator" },
      ]}
      relatedTools={getRelatedTools("/tools/financial-calculator", 3)}
      guideSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How EMI, GST, and SIP Calculations Work
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <li>
              <strong>Loan EMI:</strong> Uses the standard reducing-balance formula based on
              principal, monthly interest rate, and loan tenure in months.
            </li>
            <li>
              <strong>GST Split:</strong> Computes both GST-exclusive additions and
              GST-inclusive reverse breakdowns, splitting total tax equally into CGST and SGST.
            </li>
            <li>
              <strong>SIP Returns:</strong> Projects future mutual fund corpus using monthly
              compounding at your expected annual return rate.
            </li>
          </ul>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">Is my financial data stored or sent anywhere?</p>
            <p>
              No. Every calculation runs locally inside your browser in real time. Nothing is
              saved to a database or transmitted over the network.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Mode Tabs */}
        <div role="tablist" aria-label="Financial calculator mode" className="flex flex-wrap gap-2">
          {[
            { id: "emi" as const, label: "Loan EMI Calculator" },
            { id: "gst" as const, label: "GST Calculator (CGST/SGST)" },
            { id: "sip" as const, label: "SIP Return Calculator" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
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

        {/* EMI TAB */}
        {activeTab === "emi" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="loan-amount" className="block text-xs font-bold text-slate-700">
                  Loan Amount (₹)
                </label>
                <input
                  id="loan-amount"
                  type="number"
                  min={0}
                  step={1000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="loan-rate" className="block text-xs font-bold text-slate-700">
                  Interest Rate (% p.a.)
                </label>
                <input
                  id="loan-rate"
                  type="number"
                  min={0}
                  max={50}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="loan-years" className="block text-xs font-bold text-slate-700">
                  Tenure (Years)
                </label>
                <input
                  id="loan-years"
                  type="number"
                  min={1}
                  max={40}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>
            </div>

            <SurfaceCard className="p-5 bg-blue-50/70 border-blue-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
                  Monthly EMI
                </p>
                <p className="text-2xl font-extrabold text-blue-700 mt-1">
                  {formatInr(emiResult.emi)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Total Interest
                </p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">
                  {formatInr(emiResult.totalInterest)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Total Payment
                </p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">
                  {formatInr(emiResult.totalPayable)}
                </p>
              </div>
            </SurfaceCard>
          </div>
        )}

        {/* GST TAB */}
        {activeTab === "gst" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gst-amount" className="block text-xs font-bold text-slate-700">
                  Amount (₹)
                </label>
                <input
                  id="gst-amount"
                  type="number"
                  min={0}
                  step={100}
                  value={gstBaseAmount}
                  onChange={(e) => setGstBaseAmount(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gst-slab" className="block text-xs font-bold text-slate-700">
                  GST Rate (%)
                </label>
                <select
                  id="gst-slab"
                  value={gstSlab}
                  onChange={(e) => setGstSlab(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                >
                  <option value={5}>5% GST</option>
                  <option value={12}>12% GST</option>
                  <option value={18}>18% GST (Standard)</option>
                  <option value={28}>28% GST</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gst-mode" className="block text-xs font-bold text-slate-700">
                  Calculation Type
                </label>
                <select
                  id="gst-mode"
                  value={gstMode}
                  onChange={(e) => setGstMode(e.target.value as "exclusive" | "inclusive")}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                >
                  <option value="exclusive">Add GST (Exclusive)</option>
                  <option value="inclusive">Remove GST (Inclusive)</option>
                </select>
              </div>
            </div>

            <SurfaceCard className="p-5 bg-emerald-50/70 border-emerald-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Net Amount
                </p>
                <p className="text-lg font-extrabold text-slate-900 mt-1">
                  {formatInr(gstResult.netAmount)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  CGST ({gstSlab / 2}%)
                </p>
                <p className="text-lg font-extrabold text-slate-900 mt-1">
                  {formatInr(gstResult.cgst)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  SGST ({gstSlab / 2}%)
                </p>
                <p className="text-lg font-extrabold text-slate-900 mt-1">
                  {formatInr(gstResult.sgst)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Total Amount
                </p>
                <p className="text-xl font-extrabold text-emerald-700 mt-1">
                  {formatInr(gstResult.totalAmount)}
                </p>
              </div>
            </SurfaceCard>
          </div>
        )}

        {/* SIP TAB */}
        {activeTab === "sip" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="sip-monthly" className="block text-xs font-bold text-slate-700">
                  Monthly Investment (₹)
                </label>
                <input
                  id="sip-monthly"
                  type="number"
                  min={100}
                  step={500}
                  value={monthlySip}
                  onChange={(e) => setMonthlySip(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sip-rate" className="block text-xs font-bold text-slate-700">
                  Expected Return (% p.a.)
                </label>
                <input
                  id="sip-rate"
                  type="number"
                  min={1}
                  max={40}
                  step={0.5}
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sip-years" className="block text-xs font-bold text-slate-700">
                  Duration (Years)
                </label>
                <input
                  id="sip-years"
                  type="number"
                  min={1}
                  max={40}
                  value={sipYears}
                  onChange={(e) => setSipYears(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>
            </div>

            <SurfaceCard className="p-5 bg-indigo-50/70 border-indigo-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Invested Amount
                </p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">
                  {formatInr(sipResult.invested)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Est. Wealth Gain
                </p>
                <p className="text-xl font-extrabold text-emerald-700 mt-1">
                  {formatInr(sipResult.estReturns)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-800">
                  Total Future Value
                </p>
                <p className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {formatInr(sipResult.totalValue)}
                </p>
              </div>
            </SurfaceCard>
          </div>
        )}
      </div>
    </ToolShell>
  );
}