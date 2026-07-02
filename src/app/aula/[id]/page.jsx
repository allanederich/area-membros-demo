import Nav from '@/components/Nav';
import { getLesson, getLessonBody, getAllLessonIds } from '@/lib/content';
import { notFound } from 'next/navigation';
import { ChevronLeft, Clock, BookOpen } from 'lucide-react';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getAllLessonIds().map((id) => ({ id }));
}

export function generateMetadata({ params }) {
  const l = getLesson(params.id);
  return { title: l ? `${l.title} — Órbita Academy` : 'Aula' };
}

function inline(text, keyBase) {
  const parts = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<a key={`${keyBase}-${i++}`} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderBody(body) {
  const isMarkdown = body.includes('## ') || body.includes('](http');
  if (isMarkdown) {
    const blocks = body.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    return blocks.map((b, i) =>
      b.startsWith('## ') ? <h2 key={i}>{b.replace(/^##\s+/, '')}</h2> : <p key={i}>{inline(b, i)}</p>
    );
  }
  const sentences = body.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+/);
  const paras = [];
  for (let i = 0; i < sentences.length; i += 3) paras.push(sentences.slice(i, i + 3).join(' '));
  return paras.map((p, i) => <p key={i}>{p}</p>);
}

const readMin = (words) => Math.max(1, Math.round(words / 160));

export default function LessonPage({ params }) {
  const lesson = getLesson(params.id);
  if (!lesson) notFound();
  const body = getLessonBody(params.id);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10 lg:pt-14">
        <a href={`/curso/${lesson.course.slug}`} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
          <ChevronLeft size={16} /> {lesson.course.title}
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-subtle">
          <span>{lesson.module}</span>
          {lesson.duration && (
            <span className="inline-flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-subtle" /><Clock size={13} /> {lesson.duration}</span>
          )}
          {lesson.words > 0 && (
            <span className="inline-flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-subtle" /><BookOpen size={13} /> {readMin(lesson.words)} min de leitura</span>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-[2.5rem]">{lesson.title}</h1>

        <article className="prose-reader mt-9">
          {body ? renderBody(body) : <p className="text-subtle">Transcrição em breve.</p>}
        </article>

        <nav className="mt-14 flex gap-3 border-t border-line pt-7">
          {lesson.prev ? (
            <a href={`/aula/${lesson.prev.id}`} className="min-w-0 flex-1 rounded-2xl border border-line bg-paper px-5 py-4 transition-all hover:border-breeze/40 hover:shadow-md hover:shadow-breeze/5">
              <div className="text-xs text-subtle">← Anterior</div>
              <div className="mt-1 truncate text-sm font-medium">{lesson.prev.title}</div>
            </a>
          ) : <span className="flex-1" />}
          {lesson.next ? (
            <a href={`/aula/${lesson.next.id}`} className="min-w-0 flex-1 rounded-2xl border border-line bg-paper px-5 py-4 text-right transition-all hover:border-breeze/40 hover:shadow-md hover:shadow-breeze/5">
              <div className="text-xs text-subtle">Próxima →</div>
              <div className="mt-1 truncate text-sm font-medium">{lesson.next.title}</div>
            </a>
          ) : <span className="flex-1" />}
        </nav>
      </main>
    </>
  );
}
