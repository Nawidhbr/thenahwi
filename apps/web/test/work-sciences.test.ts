import { describe, expect, it } from "vitest";
import { workSciences } from "../src/lib/work-sciences";

// The sciences of a work (lib/work-sciences.ts), shown as tags in the library: only from the data, never guessed.
describe("the sciences of a work", () => {
  it("takes a handbook's own sciences", () => {
    expect(workSciences("alfiyya")).toEqual(["nahw", "sarf"]);
    expect(workSciences("kafiya")).toEqual(["nahw"]);
  });
  it("takes the lane a work is read in on the study paths", () => {
    expect(workSciences("bina")).toEqual(["sarf"]);
  });
  it("takes the sciences of the work a commentary is on, through its chain", () => {
    expect(workSciences("sharh-ibn-aqil")).toEqual(["nahw", "sarf"]);
    expect(workSciences("hashiyat-al-sabban")).toEqual(workSciences("sharh-al-ushmuni"));
  });
  it("gives none where the data has none", () => {
    expect(workSciences("kitab-sibawayh")).toEqual([]);
  });
});
