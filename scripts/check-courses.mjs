import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const data = JSON.parse(await read('data/courses.json'));
const source = stripTypeScriptTypes((await read('src/courses/coursesCatalog.ts')).replace(/^import .*from '\.\/types';\r?\n/m, ''));
const catalog = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
assert.deepEqual(catalog.DEFAULT_COURSES_CATALOG, data, 'fallback catalog must match published JSON');
const course = data.courses.find((c) => c.id === 'course-toan-12-dao-ham');
globalThis.window = { localStorage: {
  getItem: () => JSON.stringify({ ...data, updatedAt: '2020-01-01', courses: [] }),
  setItem: () => {},
} };
assert.ok(catalog.getInitialCoursesCatalog().courses.some((c) => c.id === course.id), 'old cache must not hide bundled content');
delete globalThis.window;
assert.equal(course.status, 'ready');
assert.ok(course.title.startsWith('Toán 12'));
const lessons = course.chapters.flatMap((c) => c.lessons);
assert.equal(lessons.length, course.lessonsCount);
assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
assert.equal(lessons.reduce((sum, l) => sum + l.durationMinutes, 0), course.durationHours * 60);
assert.ok(lessons.every(catalog.isLessonUsable));
const quiz = lessons.at(-1).quiz;
assert.equal(quiz.questions.length, 8);
assert.equal(quiz.questions.map((q) => q.answer).join(''), 'ACBDBACD');
assert.ok(quiz.questions.every((q) => q.explanation && q.options.filter((o) => o.key === q.answer).length === 1));
assert.equal(Math.round(5 / 8 * 100) >= quiz.passScorePercent, false);
assert.equal(Math.round(6 / 8 * 100) >= quiz.passScorePercent, true);
const f = (x) => x ** 3 - 3 * x;
assert.deepEqual([-2, -1, 1, 2].map(f), [-2, 2, -2, 2]);
assert.equal(2 + 4 / 2, 4);
assert.equal(Math.max(...Array.from({length: 21}, (_, x) => x * (20 - x))), 100);
assert.equal(Math.max(...Array.from({length: 31}, (_, x) => x * (60 - 2 * x))), 450);
assert.equal(Math.max(...Array.from({length: 81}, (_, x) => -x * x + 80 * x - 700)), 900);
for (const id of ['thpt-a00', 'thpt-d01']) assert.ok(data.paths.find((p) => p.id === id).courseIds.includes(course.id));
// Full-catalog invariants across all courses, lessons, quizzes, paths & subject counts
const allCourseIds = data.courses.map((c) => c.id);
assert.equal(new Set(allCourseIds).size, allCourseIds.length, 'duplicate course id');
const subjectIds = new Set(data.subjects.map((s) => s.id));
for (const c of data.courses) {
  assert.ok(subjectIds.has(c.subjectId), `unknown subjectId on ${c.id}`);
  const cLessons = (c.chapters || []).flatMap((ch) => ch.lessons || []);
  assert.equal(new Set(cLessons.map((l) => l.id)).size, cLessons.length, `duplicate lesson id in ${c.id}`);
  for (const l of cLessons) {
    if (l.type === 'document' && l.documentUrl) {
      assert.ok(catalog.isSafeHttpUrl(l.documentUrl), `unsafe/non-https documentUrl in ${c.id}/${l.id}`);
    }
    if (l.type === 'quiz' && l.quiz) {
      for (const q of l.quiz.questions) {
        assert.ok(q.explanation && q.options.filter((o) => o.key === q.answer).length === 1, `bad quiz item ${q.id} in ${c.id}/${l.id}`);
      }
    }
  }
}
for (const p of data.paths || []) {
  for (const cid of p.courseIds) assert.ok(allCourseIds.includes(cid), `path ${p.id} references missing course ${cid}`);
}
for (const s of data.subjects) {
  assert.equal(data.courses.filter((c) => c.subjectId === s.id).length, s.totalCourses, `totalCourses mismatch for ${s.id}`);
}
console.log('PASS: course content, answers, duration, paths, and fallback parity');
