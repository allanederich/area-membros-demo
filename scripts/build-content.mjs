// Gera conteúdo FICTÍCIO de demonstração (nenhum dado real de cliente).
// Produz src/content/courses.json + src/content/lessons/<id>.txt
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.cwd(), 'src', 'content');
const LESSONS = path.join(OUT, 'lessons');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(LESSONS, { recursive: true });

// ---- Pools de parágrafos genéricos, autorais, por tema ----
const POOLS = {
  marketing: [
    'A base de qualquer estratégia é entender profundamente quem é o seu público. Antes de pensar em canal, criativo ou orçamento, você precisa saber que problema resolve e para quem. Quanto mais específico esse recorte, mais fácil fica cada decisão seguinte.',
    'Marca não é logo nem paleta de cores: é a soma das percepções que as pessoas têm sobre você. Consistência no tom de voz e nas entregas constrói confiança, e confiança é o que reduz o custo de aquisição no longo prazo.',
    'Todo funil tem três momentos: descoberta, consideração e decisão. Conteúdo de topo educa e atrai; o de meio compara e nutre; o de fundo remove objeções e converte. Misturar as mensagens é o erro mais comum de quem está começando.',
    'Métrica de vaidade infla o ego e esconde o que importa. Curtidas e alcance ajudam, mas o que paga a conta é conversão, ticket médio e recompra. Escolha de três a cinco indicadores e acompanhe com disciplina.',
    'Um bom criativo respeita a jornada: fala a linguagem de quem ainda não te conhece e entrega uma promessa clara em segundos. Teste variações de gancho, prova e chamada — pequenas mudanças no início mudam todo o resultado.',
    'Posicionamento é escolha. Tentar ser tudo para todos dilui a mensagem e encarece a mídia. Quando você define claramente contra o que compete e para quem existe, o marketing fica mais barato e mais eficiente.',
    'Conteúdo que educa vende sozinho. Ao ensinar de graça aquilo que o seu cliente precisa saber, você constrói autoridade e cria o ambiente perfeito para uma oferta acontecer sem parecer forçada.',
    'A régua de relacionamento importa tanto quanto a captação. Ter uma lista própria — e-mail, WhatsApp ou comunidade — protege você das mudanças de algoritmo e transforma audiência emprestada em ativo seu.',
  ],
  ia: [
    'Inteligência artificial não substitui estratégia: ela acelera execução. O maior ganho aparece quando você automatiza tarefas repetitivas e libera tempo humano para o que exige julgamento, contexto e relacionamento.',
    'Um bom prompt é um bom briefing. Contexto, objetivo, formato de saída e exemplos claros mudam radicalmente a qualidade da resposta. Trate o modelo como um estagiário brilhante que precisa de instruções específicas.',
    'Comece pequeno. Escolha um processo chato e recorrente — transcrição, resumo, triagem — e automatize só ele de ponta a ponta. Uma vitória concreta gera confiança e abre espaço para os próximos passos.',
    'Dados são o combustível da automação. Antes de plugar qualquer agente, organize suas fontes: onde a informação vive, em que formato e quem pode acessar. Automação em cima de bagunça só acelera a bagunça.',
    'O segredo de um agente útil é o escopo bem definido. Uma tarefa clara, com entrada e saída previsíveis, entrega valor de verdade. Agentes que tentam fazer tudo acabam não fazendo nada bem.',
    'Sempre mantenha o humano no circuito para decisões sensíveis. A IA propõe, você revisa e aprova. Esse desenho reduz risco, cria aprendizado e evita que erros pequenos virem problemas grandes.',
    'Transcrição automática abre um universo: aulas viram texto pesquisável, texto vira resumo, resumo vira material de estudo e base de conhecimento. Um único insumo alimenta vários formatos.',
    'Meça o retorno em tempo economizado. Se um fluxo automatizado devolve horas por semana para o seu time, ele se paga rápido — e ainda melhora a consistência da entrega.',
  ],
  vendas: [
    'Venda começa muito antes da proposta. É na qualificação que você descobre se existe fit real: dor, orçamento, urgência e poder de decisão. Tempo gasto com quem não pode comprar é o recurso mais caro que você tem.',
    'Objeção não é rejeição, é pedido de informação. Quando o cliente questiona preço ou prazo, ele está dizendo o que precisa entender melhor. Ouça, valide e responda com clareza em vez de empurrar.',
    'Prospecção é jogo de consistência. Poucos contatos por dia, todo dia, batem qualquer esforço concentrado e esporádico. O segredo é ter um processo simples que você consiga repetir sem depender de motivação.',
    'A melhor abordagem é relevante e pessoal. Mostrar que você pesquisou, entende o contexto e tem algo específico a oferecer diferencia você de todo mundo que manda a mesma mensagem genérica para mil pessoas.',
    'Fechamento é consequência de um bom diagnóstico. Quando o cliente enxerga o valor com clareza e confia em você, o "sim" é natural. Pressão só funciona quando falta construção — e costuma custar caro depois.',
    'Follow-up é onde a maioria desiste e onde está o dinheiro. A maior parte das vendas acontece depois do primeiro contato. Um acompanhamento educado e útil, no tempo certo, converte muito mais do que insistência.',
    'Confiança se constrói com prova. Casos, números, depoimentos e uma comunicação honesta sobre limites fazem o cliente baixar a guarda. Prometa o que entrega e entregue o que promete.',
    'Cada não te aproxima de um sim se você aprende com ele. Registre os motivos das perdas, encontre padrões e ajuste a oferta ou o público. Vendas é um sistema que melhora com dados, não com sorte.',
  ],
};

const CLOSINGS = [
  'Na próxima aula, vamos colocar isso em prática com um exemplo passo a passo.',
  'Guarde esse conceito: ele vai voltar em praticamente todos os módulos seguintes.',
  'Faça o exercício proposto antes de avançar — a teoria só gruda quando vira prática.',
  'Se ficou alguma dúvida, revise este trecho: é a base para o que vem a seguir.',
];

// ---- Estrutura fictícia dos cursos ----
const COURSES = [
  {
    title: 'Marketing Digital do Zero', theme: 'marketing',
    modules: [
      { title: 'Módulo 1 · Fundamentos', lessons: ['Boas-vindas e visão geral', 'Definindo seu público-alvo', 'Posicionamento e proposta de valor', 'Construindo uma marca memorável'] },
      { title: 'Módulo 2 · Conteúdo e Tráfego', lessons: ['Anatomia de um funil', 'Criando conteúdo que atrai', 'Introdução ao tráfego pago', 'Métricas que realmente importam'] },
      { title: 'Módulo 3 · Conversão', lessons: ['Páginas que convertem', 'E-mail e relacionamento', 'Otimizando campanhas'] },
    ],
  },
  {
    title: 'IA Aplicada ao Negócio', theme: 'ia',
    modules: [
      { title: 'Módulo 1 · Primeiros Passos', lessons: ['O que a IA muda no seu negócio', 'Escrevendo bons prompts', 'Escolhendo o primeiro processo'] },
      { title: 'Módulo 2 · Automação na Prática', lessons: ['Organizando seus dados', 'Montando seu primeiro agente', 'Humano no circuito: revisão e controle', 'Transcrição e base de conhecimento'] },
      { title: 'Módulo 3 · Casos Práticos', lessons: ['Atendimento assistido por IA', 'Automatizando relatórios', 'Medindo retorno sobre automação'] },
    ],
  },
  {
    title: 'Vendas e Prospecção', theme: 'vendas',
    modules: [
      { title: 'Módulo 1 · Mentalidade', lessons: ['A régua da venda', 'Qualificação: com quem falar'] },
      { title: 'Módulo 2 · Processo', lessons: ['Prospecção com consistência', 'Abordagem relevante', 'Lidando com objeções'] },
      { title: 'Módulo 3 · Fechamento', lessons: ['Conduzindo ao sim', 'Follow-up que converte'] },
    ],
  },
];

const dur = (i) => {
  const total = 4 * 60 + ((i * 137) % (18 * 60)); // 4–22 min, determinístico
  const mm = String(Math.floor(total / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  return `00:${mm}:${ss}`;
};
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 50);
const wc = (s) => s.split(/\s+/).filter(Boolean).length;

let g = 0; // índice global p/ variar parágrafos
const outCourses = [];
COURSES.forEach((course, ci) => {
  const pool = POOLS[course.theme];
  const mods = course.modules.map((m) => {
    const lessons = m.lessons.map((title, li) => {
      g += 1;
      const id = `c${ci + 1}-${slug(m.title).slice(0, 12)}-${li + 1}-${slug(title).slice(0, 24)}`;
      const intro = `Nesta aula — "${title}" — o objetivo é sair da teoria e entender como aplicar isso no seu dia a dia. Vamos direto ao ponto, com exemplos que você consegue reproduzir hoje mesmo.`;
      const p1 = pool[g % pool.length];
      const p2 = pool[(g + 3) % pool.length];
      const p3 = pool[(g + 5) % pool.length];
      const closing = CLOSINGS[g % CLOSINGS.length];
      const body = [intro, p1, p2, p3, closing].join('\n\n');
      fs.writeFileSync(path.join(LESSONS, id + '.txt'), body);
      return { id, title, duration: dur(g), kind: 'video', words: wc(body) };
    });
    return { title: m.title, lessons };
  });
  const flat = mods.flatMap((m) => m.lessons);
  outCourses.push({
    slug: `${String(ci + 1).padStart(2, '0')}-${slug(course.title)}`,
    title: course.title, order: ci + 1, modules: mods,
    stats: { lessons: flat.length, transcribed: flat.length, words: flat.reduce((a, l) => a + l.words, 0) },
  });
});

fs.writeFileSync(path.join(OUT, 'courses.json'), JSON.stringify(outCourses, null, 1));
const t = outCourses.reduce((a, c) => a + c.stats.words, 0);
console.log(`[demo] cursos: ${outCourses.length} | aulas: ${outCourses.reduce((a, c) => a + c.stats.lessons, 0)} | palavras: ~${t.toLocaleString('pt-BR')}`);
