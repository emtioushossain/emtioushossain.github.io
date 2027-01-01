// Builds the résumé PDF from src/data/profile.ts, so the PDF and the site always say the same.
// Run `corepack pnpm resume` after changing the profile. Needs Microsoft Edge and Calibri (Windows).
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { profile, roles, titlesOf, skillGroups, education, certifications, leadership, md } from '../src/data/profile.ts';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = resolve('base_resume/ATS_Emtious_Md_Sazzad_Hossain_Resume.pdf');
const esc = (s) => md(s).replace(/full-stack/gi, (m) => `<span class="nw">${m}</span>`);
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const site = 'emtioushossain.github.io';
// The full name of a skill reads better to résumé parsers than its abbreviation.
const long = (s) => (s === 'PRDs' ? 'Product Requirements Documents (PRDs)' : s);

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${profile.name} - Résumé</title><style>
@page { size: Letter; margin: 0.6in 0.7in; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 10.5pt/1.27 Calibri, Carlito, sans-serif; color: #000; }
a { color: inherit; text-decoration: none; }
header { text-align: center; }
h1 { font-size: 20pt; color: #1f3864; line-height: 1.15; }
h2 { font-size: 11.5pt; color: #1f3864; text-transform: uppercase; border-bottom: 1px solid #1f3864; margin: 8pt 0 3pt; break-after: avoid; }
h3 { font-size: 10.5pt; margin-top: 5pt; break-after: avoid; }
.org { font-style: italic; break-after: avoid; }
ul { padding-left: 14pt; } li { margin-top: 1pt; break-inside: avoid; }
.nw { white-space: nowrap; }
</style>
<header><h1>${profile.name}</h1>
<p>${profile.headline} | AI and Analytics SaaS | ${profile.credentials.join(', ')}</p>
<p>${profile.location} | Open to ${profile.workMode.toLowerCase()} | <a href="${profile.phoneHref}">${profile.phone}</a> | <a href="mailto:${profile.email}">${profile.email}</a></p>
<p><a href="${profile.linkedin}">${profile.linkedinLabel}</a> | <a href="https://${site}/">${site}</a></p></header>
<h2>Summary</h2><p>${esc(profile.resumeSummary)}</p>
<h2>Skills</h2>${skillGroups.map((g) => `<p><b>${esc(g.name)}:</b> ${esc(g.items.map(long).join(', '))}</p>`).join('')}
<h2>Work experience</h2>${roles.map((r) => `${titlesOf(r).map((t) => `<h3>${esc(t.title)}${r.client ? ` (Client: ${r.client})` : ''}</h3>
<p class="org">${esc(r.company)}, ${r.location} | ${t.start} - ${t.end}</p>`).join('')}${list(r.bullets.map((b) => esc(b.t)))}`).join('')}
<h2>Education</h2><h3>${esc(education.degree)}</h3><p class="org">${esc(education.school)}, ${education.location} | ${education.years}</p>
<h2>Certifications</h2>${list(certifications.map((c) => esc(`${c.name}, ${c.issuer}, ${c.year}`)))}
<h2>Leadership and volunteering</h2>${list(leadership.map((l) => esc(`${l.role}, ${l.org} (${l.years})`)))}
</html>`;

const tmp = mkdtempSync(join(tmpdir(), 'resume-'));
try {
  const page = join(tmp, 'resume.html'), pdf = join(tmp, 'resume.pdf');
  writeFileSync(page, html);
  execFileSync(EDGE, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(tmp, 'edge')}`, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 45_000 });
  if (statSync(pdf).size < 10_000) throw new Error('The PDF looks empty; nothing was replaced.');
  copyFileSync(pdf, OUT);
  copyFileSync(pdf, resolve('public/resume.pdf'));
  console.log(`Wrote ${OUT} and public/resume.pdf`);
} finally {
  try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* Edge may still hold its profile */ }
}
