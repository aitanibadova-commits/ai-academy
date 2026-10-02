#!/usr/bin/env python3
"""Замер скорости: локальный сервер с gzip + эмуляция сети и процессора (Chrome DevTools Protocol).
python3 tools/perf.py <папка или файл> [метка]   — печатает FCP, первую отрисовку приложения, загрузку и объём."""
import asyncio, gzip, http.server, json, os, sys, threading, mimetypes
from playwright.async_api import async_playwright
TARGET=sys.argv[1]; LABEL=sys.argv[2] if len(sys.argv)>2 else TARGET
ROOT=TARGET if os.path.isdir(TARGET) else os.path.dirname(TARGET); INDEX='index.html' if os.path.isdir(TARGET) else os.path.basename(TARGET)
cache={}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        path=s.path.split('?')[0].lstrip('/') or INDEX
        fp=os.path.join(ROOT,path)
        if not os.path.isfile(fp): s.send_response(404); s.end_headers(); return
        if fp not in cache: cache[fp]=gzip.compress(open(fp,'rb').read(),6)
        b=cache[fp]; s.send_response(200); s.send_header('Content-Type',(mimetypes.guess_type(fp)[0] or 'application/octet-stream')+'; charset=utf-8'); s.send_header('Content-Encoding','gzip'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); port=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start()
# профили как в Chrome DevTools / Lighthouse
PROF={'без ограничений':None,'4G':(9e6/8,170),'Fast 3G':(1.6e6/8*0.9,562.5),'Slow 3G':(500e3/8*0.8,2000)}
async def run(p,name,cpu):
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True); pg=await ctx.new_page()
    await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
    c=await ctx.new_cdp_session(pg); await c.send('Network.enable'); await c.send('Network.setCacheDisabled',{'cacheDisabled':True})
    pr=PROF[name]
    if pr: await c.send('Network.emulateNetworkConditions',{'offline':False,'downloadThroughput':pr[0],'uploadThroughput':pr[0]/2,'latency':pr[1]})
    if cpu>1: await c.send('Emulation.setCPUThrottlingRate',{'rate':cpu})
    await pg.goto(f'http://127.0.0.1:{port}/{INDEX}',wait_until='load',timeout=240000); await pg.wait_for_timeout(2500)
    r=await pg.evaluate("""(()=>{const n=performance.getEntriesByType('navigation')[0];const f=performance.getEntriesByName('first-contentful-paint')[0];const a=performance.getEntriesByName('aia:first-render')[0];
      const res=performance.getEntriesByType('resource').filter(x=>x.startTime<(a?a.startTime:1e9)); const bytes=n.transferSize+res.reduce((s,x)=>s+(x.transferSize||0),0);
      return {fcp:f?Math.round(f.startTime):null,app:a?Math.round(a.startTime):null,load:Math.round(n.loadEventEnd),kb:Math.round(bytes/1024)}})()""")
    await b.close(); return r
async def main():
    out={}
    async with async_playwright() as p:
        for name in PROF: out[name]=await run(p,name,4)
    print(json.dumps({'label':LABEL,'cpu':'4x','results':out},ensure_ascii=False))
asyncio.run(main())
