import test from "node:test";
import assert from "node:assert/strict";
import {
  convertLandArea,
  calculatePlanPrice,
  filterCatalogItems,
  computeCountdown,
  validateEmail,
} from "./domain";

test("convertLandArea converts Guntha and Acre accurately in Maharashtra", () => {
  assert.equal(convertLandArea(40, "guntha", "acre", "Maharashtra"), 1);
  assert.equal(convertLandArea(1, "guntha", "sqft", "Maharashtra"), 1089);
});

test("convertLandArea reflects state-specific Bigha differences", () => {
  const mhSqFt = convertLandArea(1, "bigha", "sqft", "Maharashtra");
  const upSqFt = convertLandArea(1, "bigha", "sqft", "Uttar Pradesh");
  assert.equal(mhSqFt, 17424);
  assert.equal(upSqFt, 27000);
  assert.notEqual(mhSqFt, upSqFt);
});

test("convertLandArea handles negative or NaN values safely", () => {
  assert.equal(convertLandArea(-5, "acre", "sqft"), 0);
  assert.equal(convertLandArea(Number.NaN, "acre", "sqft"), 0);
});

test("calculatePlanPrice applies 20% yearly discount cleanly", () => {
  assert.equal(calculatePlanPrice(0, true), 0);
  assert.equal(calculatePlanPrice(29, false), 29);
  assert.equal(calculatePlanPrice(29, true), 23);
  assert.equal(calculatePlanPrice(49, true), 39);
});

test("filterCatalogItems filters by category and search query", () => {
  const sample = [
    { title: "WebContainers", category: "Runtime", description: "Node.js in browser" },
    { title: "PDF.js", category: "Runtime", description: "Client PDF engine" },
    { title: "Tailwind CSS", category: "Frontend", description: "Utility styling" },
  ];

  assert.equal(filterCatalogItems(sample, "", "ALL").length, 3);
  assert.equal(filterCatalogItems(sample, "", "Runtime").length, 2);
  assert.equal(filterCatalogItems(sample, "node", "Runtime").length, 1);
  assert.equal(filterCatalogItems(sample, "tailwind", "Runtime").length, 0);
});

test("computeCountdown formats remaining days, hours, minutes, seconds", () => {
  const target = 1000 * (58 * 86400 + 15 * 3600 + 50 * 60 + 7);
  const parts = computeCountdown(target, 0);
  assert.deepEqual(parts, {
    days: "58",
    hours: "15",
    minutes: "50",
    seconds: "07",
    expired: false,
  });

  const expired = computeCountdown(1000, 5000);
  assert.equal(expired.expired, true);
  assert.equal(expired.seconds, "00");
});

test("validateEmail enforces valid email syntax", () => {
  assert.equal(validateEmail("girish@ladestack.in"), true);
  assert.equal(validateEmail("  admin@ladestack.in  "), true);
  assert.equal(validateEmail("invalid-email"), false);
  assert.equal(validateEmail(""), false);
});
