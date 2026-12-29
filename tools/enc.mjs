// PNG из расчёта света → WebP без потери оттенка на полутонах
import fs from 'fs'; import sharp from 'sharp';
for (const f of fs.readdirSync('out').filter((f) => f.endsWith('.png'))) { const g = f[0] === 'S'; await sharp('out/' + f).webp({ quality: g ? 88 : 95, smartSubsample: true, effort: 6 }).toFile('out/' + f.replace('.png', '.webp')); fs.unlinkSync('out/' + f); }
