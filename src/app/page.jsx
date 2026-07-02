import Nav from '@/components/Nav';
import Reveal from '@/components/Reveal';
import { getCourses, totals } from '@/lib/content';
import { ArrowRight, BookOpen } from 'lucide-react';

export const dynamic = 'force-static';

const fmt = (n) => n.toLocaleString('pt-BR');

export default function Home() {
  const courses = getCourses();
  const t = totals();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-14 lg:px-10 lg:pt-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-breeze/20 bg-breeze-soft px-3 py-1 text-xs font-medium text-breeze-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-breeze" />
            Demonstração
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Sua área de membros,<br />gerada automaticamente.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Um agente transcreve as aulas do seu curso e entrega tudo aqui: organizado por
            curso e módulo, pronto para consultar, buscar e estudar. Este é um exemplo com
            conteúdo fictício.
          </p>

          <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5">
            {[
              [t.courses, 'Cursos'],
              [fmt(t.transcribed), 'Aulas transcritas'],
              [`${fmt(Math.round(t.words / 1000))}k`, 'Palavras'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-semibold tracking-tight">{n}</div>
                <div className="mt-0.5 text-sm text-subtle">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <hr className="my-14 border-line" />

        <div className="mb-6 text-xs font-semibold uppercase tracking-wide text-muted">Cursos</div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => {
            const pct = c.stats.lessons ? Math.round((c.stats.transcribed / c.stats.lessons) * 100) : 0;
            return (
              <Reveal key={c.slug} delay={i * 60}>
                <a
                  href={`/curso/${c.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-all duration-200 hover:border-breeze/40 hover:shadow-md hover:shadow-breeze/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-breeze-soft text-breeze-deep">
                    <BookOpen size={20} strokeWidth={2} />
                  </div>
                  <div className="mt-4 text-xs font-mono text-subtle">
                    Curso {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{c.title}</h3>

                  <div className="mt-auto pt-5">
                    <div className="h-1 overflow-hidden rounded-full bg-mist">
                      <span className="block h-full rounded-full bg-breeze" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-muted">
                        {c.stats.transcribed} de {c.stats.lessons} aulas
                      </span>
                      <ArrowRight
                        size={18}
                        className="text-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </main>
    </>
  );
}
