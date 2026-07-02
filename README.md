# Órbita Academy — Área de Membros (Demo pública)

Demonstração de área de membros gerada automaticamente a partir de transcrições de curso.
**Conteúdo 100% fictício**, criado apenas para mostrar o formato — nenhum dado real de cliente.

Visual no design system Breeze (tema claro, Plus Jakarta Sans). Next.js, publicável na Vercel.

## Acesso (público)
Login de demonstração: usuário `demo` · senha `demo` (já vêm preenchidos; é só clicar em *Entrar*).

## Rodar local
```bash
npm install
npm run dev
# http://localhost:3000
```

## Publicar na Vercel
```bash
vercel --prod
```
Funciona sem configurar variáveis de ambiente (usa os padrões de demo). Se quiser trocar as
credenciais, defina `ACCESS_USER` / `ACCESS_PASSWORD` / `SESSION_TOKEN` no painel do projeto.

## Como funciona
- `scripts/build-content.mjs` — gera o conteúdo fictício (`src/content/courses.json` + `lessons/*.txt`) no build.
- `src/middleware.js` — porta de acesso via cookie (aqui, demo pública).
- Páginas: `/` (cursos) · `/curso/[slug]` (módulos + aulas) · `/aula/[id]` (leitura).

## Conteúdo (fictício)
3 cursos de exemplo (Marketing Digital, IA Aplicada, Vendas) · 28 aulas.
