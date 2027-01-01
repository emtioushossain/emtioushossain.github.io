// Builds /agent-knowledge.txt from src/data/profile.ts at build time.
// The Cloudflare Worker (portfolio-agent) reads this file, so the chat agent
// always knows what the site says. Edit profile.ts, push, done.
import type { APIRoute } from 'astro';
import {
  profile,
  roles,
  titlesOf,
  products,
  impact,
  gaugeGroups,
  disciplines,
  principles,
  strengths,
  productLoop,
  counters,
  skillGroups,
  education,
  certifications,
  leadership,
  nav,
} from '../data/profile';
import workerSource from '../../worker/worker.js?raw';

// The Worker drops everything past MAX_FACTS, so a longer file must fail the build.
const maxFacts = Number(workerSource.match(/const MAX_FACTS = (\d+)/)?.[1]);
if (!maxFacts) throw new Error('MAX_FACTS not found in worker/worker.js');

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    `# ${profile.name}`,
    `Headline: ${profile.headline} (${profile.credentials.join(', ')})`,
    `Professional focus: ${profile.focusAreas.join(', ')}`,
    `Current job title: ${profile.currentRole}`,
    `Location: ${profile.location} (${profile.tzLabel})`,
    `Open to: ${profile.openTo.join(', ')} roles (stated by Emtious).`,
    `Work terms, stated by Emtious: open to ${profile.workMode.toLowerCase()}; notice period ${profile.noticePeriod}. Salary, visa and relocation are not covered.`,
    '',
    // The model misses facts that sit deep in the file, so the most asked ones come first.
    '## Quick facts',
    `- Education: ${education.degree}, ${education.school}, ${education.years}.`,
    `- Experience: 9+ years in SaaS product development in total, across these roles: ${[...roles].reverse().flatMap((r) => [...titlesOf(r)].reverse().map((t) => `${t.title}, ${r.company} (${t.start} to ${t.end})`)).join(', then ')}.`,
    `- No role is listed between ${roles[1].end} and ${roles[0].start}. The résumé doesn't give a reason; questions about it are best put to Emtious directly.`,
    `- Certifications: ${certifications.map((c) => c.name).join('; ')}.`,
    '',
    // Skills sit near the top because role checks compare against them.
    '## Skills',
    ...skillGroups.map((g) => `- ${g.name}: ${g.items.join(', ')}`),
    '',
    '## Contact',
    `Email: ${profile.email}`,
    `Phone: ${profile.phone}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `Website: ${url('/')}`,
    `Résumé PDF: ${url(profile.resumePdf)}`,
    '',
    '## Pages on this site',
    ...nav.map((n) => `- ${n.label}: ${url(n.href)}`),
    '',
    '## Summary',
    profile.intro,
    profile.summary,
    profile.summaryExtra,
    '',
    '## What Emtious brings',
    ...strengths.map((x) => `- ${x.title}: ${x.text}`),
    '',
    '## Focus areas',
    ...profile.focus.map((f) => `- ${f.title}: ${f.text}`),
    '',
    '## Career path, oldest first',
    ...[...roles].reverse().flatMap((r) => [...titlesOf(r)].reverse().map((t) => `- ${t.start} to ${t.end}: ${t.title}, ${r.company}`)),
    '',
    '## Experience',
  );

  for (const r of roles) {
    add(
      '',
      `### ${r.title}, ${r.company}${r.client ? ` (client: ${r.client})` : ''}`,
      `${r.start} to ${r.end}, ${r.location}`,
      ...(r.titles ? [`Job titles in this period: ${titlesOf(r).map((t) => `${t.title}, ${t.start} to ${t.end}`).join('; ')}.`] : []),
      ...r.bullets.map((b) => `- ${plain(b.t)}`),
    );
  }

  add(
    '',
    '## Product management and project management',
    'Emtious presents as a Senior Project Manager working across product management and business analysis, looking for Product Manager and Business Analyst roles. The formal job titles are Senior Project Manager (Streams Tech, since Oct 2026), Agile Project Manager (Streams Tech, before that) and Technical Project Manager (BRAC); at Streams Tech, Emtious owns the product roadmap and product backlog.',
  );
  for (const d of disciplines) {
    add('', `### ${d.name}`, d.lede, ...d.items.map((t) => `- ${t}`), `Evidence: ${d.proof.map((p) => `${p.value} ${p.label}`).join('; ')}.`, `Credentials: ${d.creds.join(', ')}.`);
  }
  add('', '## How Emtious works (product loop)', ...productLoop.map((s) => `- ${s.step}: ${s.terms.join(', ')}. Evidence (${s.where}): ${s.proof}`));
  add('', '## Product principles', ...principles.map((p) => `- ${p.title}: ${p.text} (${p.where})`));

  add('', '## Products (each has its own page)');
  for (const p of products) {
    add(
      '',
      `### ${p.name} (${p.kind}; ${p.context})`,
      `Page: ${url(`/projects/${p.slug}/`)}`,
      p.text,
      `Problem: ${p.problem}`,
      `Users: ${p.users}`,
      `Role of Emtious: ${p.myRole}`,
      `Approach: ${p.decisions.map((d) => ([d.what, d.why && `Why: ${d.why}`, d.cost && `Cost: ${d.cost}`].filter(Boolean).join(' '))).join(' ')}`,
      `Outcome: ${p.outcome}`,
      ...(p.improvements ? [`What improved: ${p.improvements.join('; ')}.`] : []),
      ...(p.scale ? [`Scale: ${p.scale}`] : []),
    );
  }

  add(
    '',
    '## Key results',
    ...gaugeGroups.flatMap((g) => g.items.map((m) => `- ${g.name}: ${m.value} ${m.label.toLowerCase()} (${m.where}). ${m.text}`)),
    ...impact.map((i) => `- ${i.value} ${i.unit}: ${i.text}`),
    ...counters.map((c) => `- ${c.value} ${c.label}`),
    '',
    '## Education',
    `${education.degree}, ${education.school}, ${education.years}`,
    '',
    '## Certifications',
    ...certifications.map((c) => `- ${c.name}, ${c.issuer}, ${c.year}`),
    '',
    '## Leadership and volunteering',
    ...leadership.map((l) => `- ${l.role}, ${l.org}, ${l.years}`),
  );

  const text = lines.join('\n') + '\n';
  if (text.length > maxFacts) {
    throw new Error(`agent-knowledge.txt has ${text.length} characters, but the Worker keeps ${maxFacts}. Raise MAX_FACTS in worker/worker.js and redeploy it.`);
  }
  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
