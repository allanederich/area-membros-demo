'use client';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';

export default function Nav() {
  const router = useRouter();
  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-10">
        <a href="/" className="flex items-center gap-2.5" aria-label="Início">
          <Logo size={34} />
          <span className="text-lg font-semibold tracking-tight">Órbita Academy</span>
          <span className="hidden sm:inline-flex items-center rounded-full border border-line bg-mist px-2 py-0.5 text-[11px] font-medium text-muted">
            Demo
          </span>
        </a>
        <div className="flex items-center gap-1">
          <a href="/" className="hidden sm:inline-flex h-9 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-mist hover:text-ink">
            Cursos
          </a>
          <Button variant="ghost" size="sm" onClick={logout}>Sair</Button>
        </div>
      </div>
    </header>
  );
}
