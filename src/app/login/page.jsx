'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState('demo');
  const [pass, setPass] = useState('demo');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function enter(u = user, p = pass) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: u, pass: p }),
      });
      const data = await res.json();
      if (data.ok) {
        const params = new URLSearchParams(window.location.search);
        const next = params.get('next');
        router.push(next && next.startsWith('/') ? next : '/');
        router.refresh();
      } else {
        setError(data.error || 'Não foi possível entrar.');
        setLoading(false);
      }
    } catch {
      setError('Erro de conexão. Tente novamente.');
      setLoading(false);
    }
  }

  const inputCls =
    'h-11 w-full rounded-xl border border-line bg-paper px-4 text-[15px] text-ink ' +
    'placeholder:text-subtle outline-none transition-colors duration-200 focus:border-ink';

  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <Logo size={44} />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Órbita Academy</h1>
            <p className="mt-1.5 text-[15px] text-muted">Área de membros · demonstração pública.</p>
          </div>
        </div>

        <div className="mb-4 rounded-xl border border-breeze/20 bg-breeze-soft px-4 py-3 text-center text-sm text-breeze-deep">
          Acesso livre para conhecer o formato. Clique abaixo para entrar.
        </div>

        <form onSubmit={(e) => { e.preventDefault(); enter(); }} noValidate className="space-y-3.5">
          <div>
            <label htmlFor="user" className="mb-1.5 block text-sm font-medium text-ink">Usuário</label>
            <input id="user" className={inputCls} type="text" autoComplete="username"
              value={user} onChange={(e) => setUser(e.target.value)} placeholder="demo" required />
          </div>
          <div>
            <label htmlFor="pass" className="mb-1.5 block text-sm font-medium text-ink">Senha</label>
            <input id="pass" className={inputCls} type="password" autoComplete="current-password"
              value={pass} onChange={(e) => setPass(e.target.value)} placeholder="demo" required />
          </div>
          <div className="min-h-[20px] text-center text-sm text-red-600" role="alert">{error}</div>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Entrando…' : 'Entrar na demonstração'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-subtle">Conteúdo fictício, apenas para demonstração.</p>
      </div>
    </div>
  );
}
