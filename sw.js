// Keep game builds and account requests on the network. Only a failed game launch needs a fallback.
const home = new URL('./', self.registration.scope);
const offlinePage = `<!DOCTYPE html><html lang="ko"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>믹스연구소</title>
<style>html{color-scheme:dark;background:#0b1230;font-size:18px;color:#f0f4ff}body{min-height:90vh;display:grid;place-content:center;text-align:center}a{color:#97efdb}</style>
<h1>믹스연구소</h1><p>게임을 열려면 인터넷에 연결해 주세요.</p><a href="./">다시 열기</a></html>`;

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== home.origin || (url.pathname !== home.pathname && url.pathname !== home.pathname + 'index.html')) return;
  event.respondWith(fetch(request).catch(() => new Response(offlinePage, {
    status: 503,
    headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}
  })));
});
