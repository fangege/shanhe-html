import html from './dist/asset0.bin'
import js from './dist/asset1.bin'
import css from './dist/asset2.bin'
import terrain from './dist/asset3.bin'
import offline from './dist/asset4.bin'

const files = new Map([
  ['/', [html, 'text/html; charset=utf-8']],
  ['/index.html', [html, 'text/html; charset=utf-8']],
  ['/world75.js', [js, 'application/javascript; charset=utf-8']],
  ['/retro74.css', [css, 'text/css; charset=utf-8']],
  ['/earth75.webp', [terrain, 'image/webp']],
  ['/shanhe-0.7.5.html', [offline, 'text/html; charset=utf-8']]
])
export default {
  fetch(request) {
    const path = new URL(request.url).pathname
    if (!files.has(path)) return new Response('Not found', {status: 404})
    const [data, type] = files.get(path)
    const headers = {
      'Content-Type': type,
      'Cache-Control': data === terrain ? 'public,max-age=604800' : 'no-cache',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff'
    }
    if (data === offline) headers['Content-Disposition'] = 'attachment; filename=shanhe-0.7.5.html'
    return new Response(request.method === 'HEAD' ? null : data, {headers})
  }
}
