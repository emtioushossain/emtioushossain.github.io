// Builds /agent-knowledge.txt from src/data/profile.ts at build time.
// The Cloudflare Worker (portfolio-agent) reads this file, so the chat agent
// always knows what the site says. Edit profile.ts, push, done.
import type { APIRoute } from 'astro';
import {
  profile,
  roles,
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

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    `# ${profile.name}`,
    `Headline: ${profile.headline} (${profile.credentials.join(', ')})`,
    `Current role: ${profile.roleLine}`,
    `Location: ${profile.location} (${profile.tzLabel})`,
    `Open to: ${profile.openTo.join(', ')} roles (stated by Emtious; salary, notice period, visa and relocation are not covered).`,
    '',
    // The model misses facts that sit deep in the file, so the most asked ones come first.
    '## Quick facts',
    `- Education: ${education.degree}, ${education.school}, ${education.years}.`,
    `- Experience: 9+ years in SaaS product development in total, across these roles: ${[...roles].reverse().map((r) => `${r.title} (${r.start} to ${r.end})`).join(', then ')}.`,
    `- No role is listed between ${roles[1].end} and ${roles[0].start}. The résumé doesn't give a reason; questions about it are best put to Emtious directly.`,
    `- Certifications: ${certifications.map((c) => c.name).join('; ')}.`,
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
    ...[...roles].reverse().map((r) => `- ${r.start} to ${r.end}: ${r.title}, ${r.company}`),
    '',
    '## Experience',
  );

  for (const r of roles) {
    add(
      '',
      `### ${r.title}, ${r.company}${r.client ? ` (client: ${r.client})` : ''}`,
      `${r.start} to ${r.end}, ${r.location}`,
      ...r.bullets.map((b) => `- ${plain(b.t)}`),
    );
  }

  add(
    '',
    '## Product management and project management',
    'Emtious is positioned as a Product Manager first and an Agile Project Manager second. The job titles are Agile Project Manager (Streams Tech) and Technical Project Manager (BRAC); at Streams Tech, Emtious owns the product roadmap and product backlog.',
  );
  for (const d of disciplines) {
    add('', `### ${d.name}`, d.lede, ...d.items.map((t) => `- ${t}`), `Evidence: ${d.proof.map((p) => `${p.value} ${p.label}`).join('; ')}.`, `Credentials: ${d.creds.join(', ')}.`);
  }
  add('', '## How Emtious works (product loop)', ...productLoop.map((s) => `- ${s.step}: ${s.terms.join(', ')}. Evidence (${s.where}): ${s.proof}`));
  add('', '## Product principles', ...principles.map((p) => `- ${p.title}: ${p.text} (${p.where})`));

  add('', '## Products (each has a case study page)');
  for (const p of products) {
    add(
      '',
      `### ${p.name} (${p.kind}; ${p.context})`,
      `Case study: ${url(`/projects/${p.slug}/`)}`,
      p.text,
      `Problem: ${p.problem}`,
      `Users: ${p.users}`,
      `Role of Emtious: ${p.myRole}`,
      `Product decisions: ${p.decisions.join(' ')}`,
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
    '## Skills',
    ...skillGroups.map((g) => `- ${g.name}: ${g.items.join(', ')}`),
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

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
