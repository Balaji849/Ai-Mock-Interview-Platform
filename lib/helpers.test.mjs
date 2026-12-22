import test from "node:test";
import assert from "node:assert/strict";
import { generateSlots } from "./helpers.js";

const day = new Date(2099, 11, 22);
const start = new Date(2099, 11, 22, 18, 30);
const end = new Date(2099, 11, 22, 19, 0);

test("a short window gives one session with the saved boundaries", () => {
  const slots = generateSlots(day, start.toISOString(), end.toISOString());
  assert.deepEqual(slots, [
    { startTime: start, endTime: end, available: true, isBooked: false },
  ]);
});

test("daily availability repeats and conflicts only block the overlapping day", () => {
  const bookings = [{ startTime: new Date(2099, 11, 22, 18, 50), endTime: end }];
  assert.equal(generateSlots(day, start, end, bookings)[0].available, false);
  const tomorrow = new Date(2099, 11, 23);
  assert.equal(generateSlots(tomorrow, start, end, bookings)[0].available, true);
});

test("longer windows retain full 45-minute sessions and skip a partial tail", () => {
  const slots = generateSlots(day, start, new Date(2099, 11, 22, 20, 15));
  assert.equal(slots.length, 2);
  assert.deepEqual(slots[0].endTime, new Date(2099, 11, 22, 19, 15));
  assert.deepEqual(slots[1].endTime, new Date(2099, 11, 22, 20, 0));
});

test("past or empty windows yield no sessions", () => {
  assert.deepEqual(generateSlots(new Date(2000, 0, 1), start, end), []);
  assert.deepEqual(generateSlots(day, start, start), []);
});
