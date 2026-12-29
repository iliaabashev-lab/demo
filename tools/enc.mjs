// PNG из расчёта света → WebP без потери оттенка на полутонах; для телефона добавляется размер 3072
import fs from 'fs'; import sharp from 'sharp'; sharp.cache(false);
const put = (s, f) => s.webp({ quality: f[0] === 'S' ? 88 : 95, smartSubsample: true, effort: 5 }).toFile('out/' + f);
for (const f of fs.readdirSync('out').filter((f) => f.endsWith('.png'))) { const i = 'out/' + f; await put(sharp(i, { limitInputPixels: false }), f.replace('.png', '.webp')); if (f.includes('_4096')) await put(sharp(i).resize(3072, 3072, { kernel: 'mitchell' }), f.replace('4096.png', '3072.webp')); fs.unlinkSync(i); }
