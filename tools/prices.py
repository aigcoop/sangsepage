import json,re,subprocess,time,html,os
D=json.load(open('ys_data.json')); S=[p for p in D if p['cat']!='pack' and not p.get('isset')]
out=json.load(open('order_prices.json')) if os.path.exists('order_prices.json') else {}
def grab(u):
    s=subprocess.run(['curl','-sS','-m','40',u],capture_output=True,text=True).stdout
    k=s.find('class="order-prt-desc"'); seg=s[k:k+6000] if k>0 else ''
    t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',seg)))
    g=lambda pat:(lambda m:int(m.group(1).replace(',','')) if m else None)(re.search(pat,t))
    return dict(qty=g(r'주문수량\s*:\s*([\d,]+)'),retail=g(r'소비자가\s*:\s*([\d,]+)'),unit=g(r'링크오더\s*:\s*([\d,]+)'),pay=g(r'결제금액\s*:\s*([\d,]+)'),items=len(re.findall('class="order-prt-desc"',s)), name=(re.search(r'\]\s*(.*?)\s{2,}',t) or [None,None])[1] if False else None)
for p in S:
    key=p.get('ino') or 'd%d'%p['n']
    if key in out and all(out[key].get(q) for q in out[key]['_want']): continue
    urls={}
    if p.get('order'): urls['1']=p['order'][0]['url']
    urls.update(p.get('qurl',{}))
    if not urls: print(key,p['name'],'NO ORDER LINK',flush=True); out[key]={'_want':[]}; continue
    rec={'_want':list(urls)}
    for q,u in urls.items():
        try: rec[q]=grab(u)
        except Exception as e: rec[q]=None
        time.sleep(0.4)
    out[key]=rec; json.dump(out,open('order_prices.json','w'),ensure_ascii=False)
    print(key,p['name'],{q:(rec[q] and (rec[q]['qty'],rec[q]['unit'],rec[q]['pay'],rec[q]['items'])) for q in urls},flush=True)
print('DONE',len(out))
