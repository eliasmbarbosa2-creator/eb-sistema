// Gera a logo "EB Energia" (versões clara e escura), as fotos de perfil e atualiza public/marca/eb-energia*.png.
// Uso: node instagram/gerar/logo.mjs
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..', '..');
const SAIDA = join(RAIZ, 'instagram', 'marca');
mkdirSync(SAIDA, { recursive: true });
const url = (p) => pathToFileURL(p).href;
const TMP = mkdtempSync(join(tmpdir(), 'eb-logo-'));

const NOME = 'ENERGIA';
const SUBTITULO = 'Projetos e Instalações Elétricas';
const COR = { escura: { texto: '#111A1C', fundo: '#FFFFFF', sub: '#0380AC' }, clara: { texto: '#E9EEF0', fundo: '#111A1C', sub: '#38AEDF' } };

// A logo: símbolo EB + raio em cima, NOME embaixo, mesma largura.
const logo = (v, sub = false) => `<div class="logo"><img src="${url(join(AQUI, `simbolo-${v}.png`))}"><div class="nome" style="color:${COR[v].texto}">${NOME}</div>${sub ? `<div class="sub" style="color:${COR[v].sub}">${SUBTITULO}</div>` : ''}</div>`;
const pagina = (corpo, fundo) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:800;src:url('${url(join(AQUI, 'fontes/montserrat-latin-800-normal.woff2'))}')}
*{margin:0;padding:0;box-sizing:border-box}html,body{background:${fundo}}
.logo{display:inline-flex;flex-direction:column;align-items:center;gap:22px;padding:6px}
.logo img{width:428px;display:block}
@font-face{font-family:B;font-weight:600;src:url('${url(join(AQUI, 'fontes/barlow-condensed-latin-600-normal.woff2'))}')}
.sub{font-family:B;font-weight:600;font-size:29px;letter-spacing:.16em;margin-right:-.16em;text-transform:uppercase;line-height:1;margin-top:-2px}
.nome{font-family:M;font-weight:800;font-size:102px;line-height:.8;letter-spacing:.06em;margin-right:-.06em;padding-top:10px}
.perfil{width:1080px;height:1080px;display:grid;place-items:center;background:${fundo}}
.perfil .logo{transform:scale(1.32)}
</style></head><body>${corpo}</body></html>`;

const browser = await chromium.launch();
async function foto(html, arq, opts) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: opts.escala ?? 1 });
  const f = join(TMP, 'p.html'); writeFileSync(f, html);
  await page.goto(url(f)); await page.evaluate(() => document.fonts.ready);
  if (opts.recorte) await page.locator('.logo').screenshot({ path: arq, omitBackground: true });
  else await page.screenshot({ path: arq });
  await page.close();
}
for (const v of ['escura', 'clara']) {
  // Logo sem fundo (transparente), em alta resolução
  await foto(pagina(logo(v), 'transparent'), join(SAIDA, `logo-eb-energia-${v}.png`), { recorte: true, escala: 2 });
  // Com o subtítulo (cartão, uniforme, PDF, fachada)
  await foto(pagina(logo(v, true), 'transparent'), join(SAIDA, `logo-eb-energia-${v}-subtitulo.png`), { recorte: true, escala: 2 });
  // Foto de perfil 1080x1080 (a logo cabe inteira no círculo do Instagram)
  await foto(pagina(`<div class="perfil">${logo(v)}</div>`, COR[v].fundo), join(SAIDA, `perfil-fundo-${v === 'clara' ? 'escuro' : 'claro'}.png`), {});
}
// Logos do site, das propostas e do PDF: com subtítulo, 2x para ficar nítido
await foto(pagina(logo('escura', true), 'transparent'), join(RAIZ, 'public/marca/eb-energia.png'), { recorte: true, escala: 2 });
await foto(pagina(logo('clara', true), 'transparent'), join(RAIZ, 'public/marca/eb-energia-claro.png'), { recorte: true, escala: 2 });
await browser.close();
console.log('ok logos');
