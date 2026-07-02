import fs from 'node:fs';
import path from 'node:path';
import courses from '@/content/courses.json';

const LESSONS_DIR = path.join(process.cwd(), 'src', 'content', 'lessons');

export function getCourses() {
  return courses;
}

export function getCourse(slug) {
  return courses.find((c) => c.slug === slug) || null;
}

export function getAllLessonIds() {
  const ids = [];
  for (const c of courses) for (const m of c.modules) for (const l of m.lessons) ids.push(l.id);
  return ids;
}

export function getLesson(id) {
  for (const c of courses) {
    for (let mi = 0; mi < c.modules.length; mi++) {
      const m = c.modules[mi];
      const idx = m.lessons.findIndex((l) => l.id === id);
      if (idx !== -1) {
        const flat = c.modules.flatMap((mm) => mm.lessons);
        const gi = flat.findIndex((l) => l.id === id);
        return {
          ...m.lessons[idx],
          course: { slug: c.slug, title: c.title },
          module: m.title,
          prev: flat[gi - 1] || null,
          next: flat[gi + 1] || null,
        };
      }
    }
  }
  return null;
}

export function getLessonBody(id) {
  const p = path.join(LESSONS_DIR, id + '.txt');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

export function totals() {
  const lessons = courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
  return {
    courses: courses.length,
    lessons: lessons.length,
    transcribed: lessons.filter((l) => l.words > 0).length,
    words: lessons.reduce((a, l) => a + l.words, 0),
  };
}
