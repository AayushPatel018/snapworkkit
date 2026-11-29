import { describe, expect, it } from "vitest";
import {
  calculateMarksPercentage,
  calculatePercentageOfValue,
  csvToJsonArray,
  parsePageRangeExpression,
} from "../../app/lib/toolCalculators";

describe("toolCalculators", () => {
  it("calculates marks percentage accurately and rejects zero/negative totals", () => {
    expect(calculateMarksPercentage(420, 500)).toEqual({ percentage: 84 });
    expect(calculateMarksPercentage(78.5, 100)).toEqual({ percentage: 78.5 });
    expect(calculateMarksPercentage(50, 0)).toBeNull();
    expect(calculateMarksPercentage(-10, 100)).toBeNull();
  });

  it("calculates percentage of a base number", () => {
    expect(calculatePercentageOfValue(15, 2500)).toBe(375);
    expect(calculatePercentageOfValue(0, 1000)).toBe(0);
    expect(calculatePercentageOfValue(Number.NaN, 100)).toBeNull();
  });

  it("parses valid PDF page ranges into zero-based sorted indices", () => {
    expect(parsePageRangeExpression("1, 3-5, 2", 6)).toEqual([0, 1, 2, 3, 4]);
    expect(parsePageRangeExpression("0, 99, abc", 4)).toEqual([]);
    expect(parsePageRangeExpression("1-2", 0)).toEqual([]);
  });

  it("converts valid CSV including quoted commas into formatted JSON", () => {
    const csv = `name,city\n"Patel, Aayush",Ahmedabad\nRiya,Surat`;
    const parsed = JSON.parse(csvToJsonArray(csv)) as Array<Record<string, string>>;
    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toEqual({ name: "Patel, Aayush", city: "Ahmedabad" });
  });

  it("throws when CSV has fewer than 2 non-empty lines", () => {
    expect(() => csvToJsonArray("only_header")).toThrow();
  });
});