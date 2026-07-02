import Nav from '@/components/Nav';
import Reveal from '@/components/Reveal';
import { getCourse, getCourses } from '@/lib/content';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight, PlayCircle, FileText, Clock } from 'lucide-react';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getCourses().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const c = getCourse(params.slug);
  return { title: c ? `${c.title} — Órbita Academy` : 'Curso' };
}

const kindLabel = { video: 'Transcrição', abc: 'Aula prática', pending: 'Sem transcrição' };

function KindIcon({ kind }) {
  if (kind === 'abc') return <FileText size={17} strokeWidth={2} className="text-cta-deep" />;
  if (kind === 'pending') return <FileText size={17} strokeWidth={2} className="text-subtle" />;
  return <PlayCircle size={17} strokeWidth={2} className="text-breeze-deep" />;
}

export default function CoursePage({ params }) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  let n = 0;
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-10 lg:px-10 lg:pt-14">
        <a href="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
          <ChevronLeft size={16} /> Todos os cursos
        </a>

        <Reveal>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{course.title}</h1>
          <p className="mt-2 text-[15px] text-muted">
            {course.stats.transcribed} de {course.stats.lessons} aulas transcritas ·{' '}
            {course.modules.length} {course.modules.length === 1 ? 'módulo' : 'módulos'}
          </p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {course.modules.map((m, mi) => (
            <Reveal key={mi} delay={Math.min(mi * 50, 250)}>
              <section className="overflow-hidden rounded-2xl border border-line bg-paper">
                <div className="border-b border-line px-5 py-4 lg:px-6">
                  <h2 className="text-[15px] font-semibold tracking-tight">{m.title}</h2>
                  <p className="mt-0.5 text-xs text-subtle">
                    {m.lessons.length} {m.lessons.length === 1 ? 'aula' : 'aulas'}
                  </p>
                </div>
                <ul>
                  {m.lessons.map((l) => {
                    n += 1;
                    const readable = l.words > 0;
                    const inner = (
                      <>
                        <span className="w-6 flex-none font-mono text-xs text-subtle">
                          {String(n).padStart(2, '0')}
                        </span>
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-mist">
                          <KindIcon kind={l.kind} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] tracking-tight text-ink">{l.title}</span>
                          <span className="mt-0.5 flex items-center gap-2 text-xs text-subtle">
                            <span>{kindLabel[l.kind]}</span>
                            {l.duration && (
                              <>
                                <span className="h-0.5 w-0.5 rounded-full bg-subtle" />
                                <span className="inline-flex items-center gap-1"><Clock size={11} /> {l.duration}</span>
                              </>
                            )}
                          </span>
                        </span>
                        {readable ? (
                          <ChevronRight size={18} className="flex-none text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink" />
                        ) : (
                          <span className="flex-none rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-subtle">em breve</span>
                        )}
                      </>
                    );
                    return (
                      <li key={l.id} className="border-t border-line first:border-t-0">
                        {readable ? (
                          <a href={`/aula/${l.id}`} className="group flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-mist lg:px-6">
                            {inner}
                          </a>
                        ) : (
                          <div className="flex items-center gap-3.5 px-5 py-3.5 opacity-60 lg:px-6">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </main>
    </>
  );
}
