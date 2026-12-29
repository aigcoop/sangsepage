import json,os,re,sys,asyncio
from playwright.async_api import async_playwright
D=json.load(open('ys_data.json'))
S=[p for p in D if p['cat']!='pack' and not p.get('isset')]
inos=[p['ino'] for p in S if p.get('ino')]
src=open('shot.py').read(); JS=re.search(r"JS=r'''(.*?)'''",src,re.S).group(1)
TOP=r'''()=>{const q=s=>{const e=document.querySelector(s);return e?e.innerText.trim():null};
 return {name:q('.pdt-name2'),en:q('.en-name2'),intro:(document.querySelector('.pdt_intro')||{}).innerHTML||null,retail:q('.price2 span'),amt:(document.querySelector('input#amt')||{}).value||null,
 imgs:[...document.querySelectorAll('.view-img .slick-slide:not(.slick-cloned) img')].map(i=>i.src), deli:q('.deli-free'), status:q('.status-point'), tabs:[...document.querySelectorAll('.view-detail-box .tab-view-btn')].map(b=>b.innerText.replace(/\s+/g,'')), boxes:document.querySelectorAll('.view-detail-box .tab-view-box').length}}'''
UA='Mozilla/5.0 (Linux; Android 13; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
async def one(ctx,ino,sem):
    out=f'live/{ino}.json'
    if os.path.exists(out): return
    async with sem:
        pg=await ctx.new_page()
        try:
            await pg.goto(f'https://vcshop.gcoop.com/kr/display?itemNo={ino}',wait_until='domcontentloaded',timeout=60000)
            try: await pg.wait_for_function("document.readyState==='complete'",timeout=25000)
            except Exception: pass
            await pg.wait_for_timeout(2500)
            if not await pg.query_selector('.view-detail-box'): print(ino,'NO view-detail-box',pg.url,flush=True); return
            css=await pg.evaluate(JS); top=await pg.evaluate(TOP); html=await pg.content()
            json.dump({'css':css,'top':top},open(out,'w'),ensure_ascii=False); open(f'live/{ino}.html','w').write(html)
            print(ino,top['name'],top['retail'],top['amt'],top['tabs'],len(css['out']),flush=True)
        except Exception as e: print(ino,'ERR',str(e)[:150],flush=True)
        finally: await pg.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome',proxy={'server':os.environ['HTTPS_PROXY']})
        ctx=await b.new_context(viewport={'width':390,'height':844},user_agent=UA,is_mobile=True,device_scale_factor=1)
        sem=asyncio.Semaphore(2)
        await asyncio.gather(*[one(ctx,i,sem) for i in inos]); await b.close()
asyncio.run(main()); print('DONE',len([f for f in os.listdir('live') if f.endswith('.json')]),'/',len(inos))
