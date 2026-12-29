// Тур хранится в телефоне: повторный вход без загрузки и без интернета. Страница всегда сначала спрашивает сеть, поэтому обновления приходят сразу.
const NAME = 'kv-339', TIME = 5000;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const keep = async (req, res) => { if (!res.ok || res.status !== 200) return; const c = await caches.open(NAME); await c.delete(req, { ignoreSearch: true }); await c.put(req, res); };
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), root = new URL('./', self.location).pathname; if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(root)) return;
  if (e.request.mode === 'navigate') {
    const page = new Request(root + 'index.html');
    e.respondWith((async () => {
      const net = fetch(e.request).then((r) => { e.waitUntil(keep(page, r.clone()).catch(() => 0)); return r; }), old = await (await caches.open(NAME)).match(page);
      return old ? Promise.race([net, new Promise((_, no) => setTimeout(no, TIME))]).catch(() => old) : net;
    })()); return;
  }
  // у файла в адресе метка содержимого: совпал адрес — файл тот же самый
  if (u.search.length < 5 && !/\.(woff2|png)$/.test(u.pathname)) return;
  e.respondWith((async () => { const old = await (await caches.open(NAME)).match(e.request); if (old) return old; const r = await fetch(e.request); e.waitUntil(keep(e.request, r.clone()).catch(() => 0)); return r; })());
});
