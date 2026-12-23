import test from 'node:test';
import assert from 'node:assert/strict';
import { groupSubmissions, submissionCalendar } from '../src/submissions.js';

test('Dhaka midnight splits consecutive attempts across New Year', () => {
  const time = Date.parse('2024-12-31T18:00:00Z');
  const data = groupSubmissions([-1,0,1].map(offset => ({
    creationTimeSeconds:time / 1000 + offset,
  })), time);
  assert.deepEqual(data.counts, {'2024-12-31':1, '2025-01-01':2});
  assert.equal(submissionCalendar(data,'2024').days.length, 366);
  assert.equal(submissionCalendar(data,'2025').total, 2);
});

test('a missed day resets the streak while all attempts count', () => {
  const data = {today:'2025-01-04',counts:{'2025-01-01':1,'2025-01-02':8,'2025-01-04':3}};
  const calendar = submissionCalendar(data,'2025');
  assert.equal(calendar.longest,2);
  assert.equal(calendar.active,3);
  assert.equal(calendar.total,12);
  assert.deepEqual(calendar.days.map(day=>day.level),[1,4,0,2]);
  assert.equal(submissionCalendar(data).days.length,365);
});
