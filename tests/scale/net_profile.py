# Сетевой профиль клиента на своём хостинге (локальный сервер hosted/server/dev.mjs).
# Меряет: первую загрузку (пустой кэш), повторный визит, типичную сессию ученика — число запросов, байты (сырые и gzip),
# отдельно — запросы к /api (именно они расходуют вызовы функций). Внешние адреса (шрифты, CDN) только считаются:
# в песочнице они недоступны. Запуск: tests/scale/net_profile.sh  → печатает JSON-сводку.
import asyncio, os, json, gzip, random, sys
from playwright.async_api import async_playwright
U = os.environ.get('HOSTED_URL', 'http://localhost:8891/')
OUT = os.environ.get('OUT', '')

class Rec:
    def __init__(s): s.rows = []
    def reset(s): s.rows = []
    async def on(s, resp):
        req = resp.request; url = req.url
        pdata = (req.post_data or '') if req.method != 'GET' else ''
        try: body = await resp.body()
        except Exception: body = b''
        sw = resp.from_service_worker
        s.rows.append({'url': url, 'm': req.method, 'st': resp.status, 'raw': 0 if sw else len(body), 'gz': 0 if sw else (len(gzip.compress(body, 6)) if body else 0),
                       'api': '/api/' in url, 'ext': not url.startswith(U), 'sw': sw, 'body': ','.join(sorted(set(__import__('re').findall(r'data/users/[^/]+/([A-Za-z0-9_\-]+)', pdata))))})
    def failed(s, req):
        s.rows.append({'url': req.url, 'm': req.method, 'st': 0, 'raw': 0, 'gz': 0, 'api': '/api/' in req.url, 'ext': not req.url.startswith(U)})
    def summary(s):
        own = [r for r in s.rows if not r['ext']]; api = [r for r in own if r['api']]; st = [r for r in own if not r['api']]
        apis = {}
        for r in api: k = r['m'] + ' ' + r['url'].split('/api/')[1].split('?')[0] + ('?' + r['url'].split('?')[1].split('=')[0] if '?' in r['url'] else ''); apis[k] = apis.get(k, 0) + 1
        return {'requests': len(own), 'static': len(st), 'static_from_net_200': len([r for r in st if r['st'] == 200 and not r.get('sw')]), 'served_by_sw_cache': len([r for r in st if r.get('sw')]),
                'api_writes': sorted(set(r.get('body','')[:200] for r in api if r['m'] != 'GET')), 'not_modified_304': len([r for r in st if r['st'] == 304]),
                'kb_raw': round(sum(r['raw'] for r in st) / 1024), 'kb_gzip': round(sum(r['gz'] for r in st) / 1024),
                'api': len(api), 'api_by_kind': apis, 'external_attempts': sorted({r['url'].split('?')[0][:90] for r in s.rows if r['ext']})}

async def main():
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(bypass_csp=True); pg = await ctx.new_page(); R = Rec(); errs = []
        pg.on('response', lambda r: asyncio.ensure_future(R.on(r))); pg.on('requestfailed', R.failed)
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith(U) else r.abort())
        async def settle(ms=1500):
            await pg.wait_for_function('typeof Auth!=="undefined"&&Auth.isReady', timeout=20000)
            await pg.wait_for_function('!document.querySelector("#main [aria-busy=true]")', timeout=20000); await pg.wait_for_timeout(ms)
        await pg.goto(U + '#/'); await settle(2500); res['1_first_visit_home'] = R.summary(); R.reset()
        await pg.goto(U + '#/catalog'); await settle(); await pg.goto(U + '#/lesson/ai-foundations-1-1'); await settle(2500); res['2_first_lesson'] = R.summary(); R.reset()
        await pg.reload(); await settle(2500); res['3_repeat_visit_reload'] = R.summary(); R.reset()
        # регистрация и типичная сессия
        email = 'scale.%d@example.com' % random.randrange(10**9); pw = 'Kx7#mPq2vLr9!'
        await pg.goto(U + '#/signup'); await settle(800)
        await pg.fill('#fName', 'Нагрузка'); await pg.fill('#fEmail', email); await pg.fill('#fPw', pw); await pg.fill('#fPw2', pw); await pg.check('#fTerms')
        await pg.click('#authBtn'); await pg.wait_for_function('Auth.user', timeout=30000); await pg.wait_for_timeout(3000)
        res['4_signup'] = R.summary(); R.reset()
        # сессия: 3 урока, 40 изменений прогресса, 10 правок заметок, 2 файла
        for lid in ['ai-foundations-1-1', 'ai-foundations-1-2', 'ai-foundations-1-3']:
            await pg.goto(U + '#/lesson/' + lid); await settle(1200)
        await pg.evaluate("""(async()=>{ for(let i=0;i<40;i++){ Store.set({xp:(Store.get().xp||0)+1}); await new Promise(r=>setTimeout(r,50)) }
          for(let i=0;i<10;i++){ Work.set('ai-foundations-1-1',{notes:'заметка '+i}); await new Promise(r=>setTimeout(r,80)) }
          await Files.add(new File(['hello'],'a.txt',{type:'text/plain'})); await Files.add(new File(['world'],'b.txt',{type:'text/plain'}));
          Store.flush(); await Vault.flushNow() })()""")
        await pg.wait_for_timeout(2500)
        res['5_session_3_lessons_40_changes_10_notes_2_files'] = R.summary(); R.reset()
        await pg.reload(); await settle(3000); res['6_reload_logged_in'] = R.summary(); R.reset()
        res['page_errors'] = errs
        await b.close()
    s = json.dumps(res, ensure_ascii=False, indent=1); print(s)
    if OUT: open(OUT, 'w').write(s)
asyncio.run(main())
