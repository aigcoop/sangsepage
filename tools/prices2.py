import json,re,subprocess,html,sys
from concurrent.futures import ThreadPoolExecutor
D=json.load(open('ys_data.json')); S=[p for p in D if p['cat']!='pack' and not p.get('isset')]
def num(x): return int(x.replace(',','')) if x else None
def grab(u):
    for _ in range(2):
        s=subprocess.run(['curl','-sS','-m','45',u],capture_output=True,text=True).stdout
        if 'order-prt-desc' in s: break
    items=[]
    for m in re.finditer(r'name="basketItem"[^>]*value="(\d+)"[^>]*>\s*<input[^>]*name="quantity"[^>]*value="(\d+)"(.*?)(?=name="basketItem"|<!-- E : 상품 정보 for문)',s,flags=re.S):
        seg=m.group(3); t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',seg)))
        nm=re.search(r'class="cate-path">[^<]*</span>\s*([^<]+)',seg)
        g=lambda pat:(lambda x:num(x.group(1)) if x else None)(re.search(pat,t))
        items.append(dict(item=m.group(1),qty=int(m.group(2)),name=html.unescape(nm.group(1).strip()) if nm else None,retail=g(r'소비자가\s*:\s*([\d,]+)'),unit=g(r'링크오더\s*:\s*([\d,]+)'),pay=g(r'결제금액\s*:\s*([\d,]+)')))
    return items
jobs=[]
for p in S:
    key=p.get('ino') or 'd%d'%p['n']
    if p.get('order'): jobs.append((key,'1',p['order'][0]['url']))
    for q,u in (p.get('qurl') or {}).items(): jobs.append((key,q,u))
out={}
def run(j):
    k,q,u=j
    try: r=grab(u)
    except Exception as e: r=None
    return k,q,u,r
with ThreadPoolExecutor(3) as ex:
    for k,q,u,r in ex.map(run,jobs):
        out.setdefault(k,{})[q]=dict(url=u,items=r); print(k,q,r,flush=True)
json.dump(out,open('order_prices2.json','w'),ensure_ascii=False); print('DONE',len(jobs))
