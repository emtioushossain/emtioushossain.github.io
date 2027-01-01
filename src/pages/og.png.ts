// The 1200×630 social preview image, built from profile.ts at build time.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { join } from 'node:path';
import { profile } from '../data/profile';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: APIRoute = async () => {
  const W = 1200, H = 630, P = 340; // P: portrait size
  const photo = await sharp(join(process.cwd(), 'src/assets/portrait.jpg')) // builds run from the repo root
    .resize(P, P, { fit: 'cover', position: 'top' })
    .composite([{ input: Buffer.from(`<svg width="${P}" height="${P}"><rect width="${P}" height="${P}" rx="36" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const [first, ...rest] = profile.name.split(' ');
  const [title, nextTitle] = profile.headline.split(' | ');
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#b9aeff"/><stop offset="1" stop-color="#6fdcec"/></linearGradient>
      <radialGradient id="a" cx="0.15" cy="0.1" r="0.7"><stop offset="0" stop-color="#a497ff" stop-opacity="0.28"/><stop offset="1" stop-color="#a497ff" stop-opacity="0"/></radialGradient>
      <pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#c8cde6" fill-opacity="0.12"/></pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="#0e0f13"/>
    <rect width="${W}" height="${H}" fill="url(#d)"/>
    <rect width="${W}" height="${H}" fill="url(#a)"/>
    <g font-family="Manrope, Segoe UI, Helvetica, Arial, sans-serif">
      <text x="72" y="150" font-size="26" fill="#9d9fb0" letter-spacing="2">${esc(profile.credentials.join('  ·  '))}</text>
      <text x="72" y="240" font-size="60" font-weight="800" fill="#ececf1" letter-spacing="-2">${esc(first)}</text>
      <text x="72" y="312" font-size="60" font-weight="800" fill="url(#g)" letter-spacing="-2">${esc(rest.join(' '))}</text>
      <text x="72" y="400" font-size="28" font-weight="600" fill="#ececf1">${esc(title)}</text>
      <text x="72" y="445" font-size="26" fill="#c9cad6">${esc(nextTitle)}</text>
      <text x="72" y="560" font-size="24" fill="#868899">${esc(profile.location)}  ·  emtioushossain.github.io</text>
    </g>
    <rect x="${W - P - 72 - 3}" y="${(H - P) / 2 - 3}" width="${P + 6}" height="${P + 6}" rx="39" fill="url(#g)"/>
  </svg>`;

  const png = await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: W - P - 72, top: (H - P) / 2 }])
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
