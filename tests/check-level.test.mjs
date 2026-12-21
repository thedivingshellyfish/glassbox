// Glass Box :: check-level.test.mjs -- levels and next steps of the self-check.
// Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { criteriaIds, levelOf, nextStep, labelOf } from "../static/js/check-level.js";

const all = (answer) => Object.fromEntries(criteriaIds.map((id) => [id, answer]));

test("every criterion yes reaches excellent", () => {
  assert.equal(levelOf(all("yes")), "excellent");
});

test("nothing answered reaches no level", () => {
  assert.equal(levelOf({}), "");
});

test("a partly met criterion does not count: a badge needs evidence", () => {
  assert.equal(levelOf({ ...all("yes"), eth: "mostly" }), "");
});

test("the levels build on each other", () => {
  // ORCID and Zenodo without privacy first is still only Maxim.
  assert.equal(levelOf({ ...all("yes"), k6: "no" }), "maxim");
  assert.equal(levelOf({ ...all("yes"), k8: "no" }), "plus");
});

test("the next step names the first missing criterion of the next level", () => {
  const answers = { ...all("yes"), k6: "no", gb: "yes" };
  assert.deepEqual(nextStep(levelOf(answers), answers), ["next.missing", { k: "6", level: "level.plus" }]);
});

test("without a level, the next step points to the Maxim", () => {
  const answers = { ...all("yes"), chk: "no" };
  assert.deepEqual(nextStep("", answers), ["next.missing", { k: "3c", level: "level.maxim" }]);
});

test("a level without GLASSBOX.md asks for the sheet first", () => {
  assert.deepEqual(nextStep("plus", { ...all("yes"), gb: "no" }), ["next.sheet", {}]);
});

test("excellent with a sheet says to repeat the check", () => {
  assert.deepEqual(nextStep("excellent", { ...all("yes"), gb: "yes" }), ["next.excellent", {}]);
});

test("the parts of criterion 3 are labelled 3a to 3c", () => {
  assert.deepEqual(["ai", "eth", "chk", "k7"].map(labelOf), ["3a", "3b", "3c", "7"]);
});
