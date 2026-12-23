// Run with Node 22.13+ using node --test booking-inventory.test.mjs
// Query logic from EventSphere, backend/src/Repositories/BookingRepository.php
// at 51d52699e15af9c85c840d2cc9a9ae9ee65ef7fb. SQLite fixtures exercise
// the filters only. MySQL transaction isolation and PHP are outside this test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec(`
  CREATE TABLE bookings(event_id TEXT, service_date TEXT, quantity INTEGER, status TEXT);
  INSERT INTO bookings VALUES
    ('class', NULL, 2, 'pending'),
    ('class', NULL, 3, 'confirmed'),
    ('class', NULL, 1, 'completed'),
    ('class', NULL, 8, 'cancelled'),
    ('hall', '2026-12-25', 10, 'pending'),
    ('hall', '2026-12-26', 12, 'rejected');
`);
const occupied = "('pending', 'confirmed', 'completed')";
const tickets = db.prepare(
  "SELECT COALESCE(SUM(quantity), 0) FROM bookings WHERE event_id = ? AND status IN " + occupied,
);
const service = db.prepare(
  "SELECT 1 FROM bookings WHERE event_id = ? AND service_date = ? AND status IN " + occupied + " LIMIT 1",
);

test("Only occupied tickets count toward the selected event", () => {
  assert.equal(Object.values(tickets.get("class"))[0], 6);
});
test("An event with no reservations starts at zero", () => {
  assert.equal(Object.values(tickets.get("new"))[0], 0);
});
test("A pending service request holds its date", () => {
  assert.ok(service.get("hall", "2026-12-25"));
});
test("A rejected request leaves the next date free", () => {
  assert.equal(service.get("hall", "2026-12-26"), undefined);
});
test("A second venue can use the same date", () => {
  assert.equal(service.get("other-hall", "2026-12-25"), undefined);
});
