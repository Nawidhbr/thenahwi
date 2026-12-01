import { describe, expect, it } from "vitest";
import { hijriYearSpan, honestDied, yearSpan } from "../src/lib/kb";

// The Gregorian years beside a ṭabaqāt entry's Hijri year of death (src/lib/kb.ts honestDied, used by entryDied in
// src/lib/tabaqat.ts): the scholar page's year where it has the same Hijri year, else the span of the Hijri year.
describe("Hijri years in Gregorian years", () => {
  it("knows which Gregorian years a Hijri year falls in", () => {
    expect(hijriYearSpan(1)).toEqual([622, 623]);
    expect(hijriYearSpan(354)).toEqual([965, 965]);
    expect(hijriYearSpan(672)).toEqual([1273, 1274]);
    expect(hijriYearSpan(911)).toEqual([1505, 1506]);
    expect(hijriYearSpan(1446)).toEqual([2024, 2025]);
  });
  it("writes a span short when only the last two digits change", () => {
    expect(yearSpan(1273, 1274)).toBe("1273–74");
    expect(yearSpan(1299, 1300)).toBe("1299–1300");
    expect(yearSpan(965, 965)).toBe("965");
  });
});

describe("an entry's date of death", () => {
  it("takes the scholar page's year for the same Hijri year (Ibn Malik died in Shaʿban 672, February 1274)", () => {
    expect(honestDied("672/1273", "672/1274")).toBe("672/1274");
    expect(honestDied("766/1364", "16 Dhū l-Qaʿda 766/4 August 1365 (TDV)")).toBe("766/1365");
  });
  it("shows both years when the Hijri year crosses two and nothing tells which", () => {
    expect(honestDied("672/1273")).toBe("672/1273–74");
    expect(honestDied("after 540/1145")).toBe("after 540/1145–46");
    expect(honestDied("c. 414/1023 or 415/1024")).toBe("c. 414/1023–24 or 415/1024–25");
    expect(honestDied("911/1505", "827/1424")).toBe("911/1505–06");
  });
  it("keeps a year inside one Gregorian year, a range, and a year that fits neither", () => {
    expect(honestDied("354/965")).toBe("354/965");
    expect(honestDied("alive in 540/1145–550/1155")).toBe("alive in 540/1145–550/1155");
    expect(honestDied("672/1273–74")).toBe("672/1273–74");
    expect(honestDied("672/1290")).toBe("672/1290");
  });
});
