import json,os,re,html as H,datetime
D=json.load(open('ys_data.json')); S=[p for p in D if p['cat']!='pack' and not p.get('isset')]
OP=json.load(open('order_prices.json')) if os.path.exists('order_prices.json') else {}
YS='https://shop.dailygungang.com/'
base=json.load(open('data/3276.json'))
# 탭·정보고시·이미지에 필요한 규칙만 남김 (기기 2종용)
keep=[r for r in base['css'].split('\n') if re.search(r'tab-|product_info|product_detail|view-detail-box|gc-mo (div|ul|li|img|button|strong|a|\*|h\d|,)|gc-mo\{',r) or r.startswith('#gcp .gc-mo *')]
devcss='\n'.join(keep)
def esc(s): return H.escape(s,quote=False)
def device(p):
    key='d%d'%p['n']
    imgs=''.join(f'<img alt="{esc(p["name"])}" loading="lazy" src="{YS}{u}"/>' for u in p['dimgs'])
    rows=''
    for k,v in p['info']:
        v='\n'.join(l for l in v.split('\n') if '카카오톡으로 문의' not in l and l.strip()!='@KK').strip()
        if not v: continue
        rows+=f'<li><div class="table-div-tit">{esc(k)}</div><div class="table-div-cont">{esc(v).replace(chr(10),"<br/>")}</div></li>'
    html=('<div class="view-detail-box"><div class="tab-detail-box"><button class="tab-view-btn on" type="button">제품상세</button><button class="tab-view-btn" type="button">정보고시</button></div>'
      f'<div class="tab-detail-box"><div class="tab-view-box on"><div align="center" class="product_detail">{imgs}</div></div>'
      f'<div class="tab-view-box"><div class="product_info"><div class="product_info-table"><ul>{rows}</ul></div></div></div></div></div>')
    desc=p['desc'].replace(' · ','\n')
    return dict(id=key,ino='',name=p['name'],en='',desc=desc,img=f'{YS}images/{p["n"]}.jpg',retail=int(p['price'].replace(',','')),price=p['member'],cat=p['cat'],tabs=['제품상세','정보고시'],css=devcss+'\n#gcp .gc-mo .product_detail img{width:100%;display:block}',html=html)
idx=[];prices={};notes=[]
for p in S:
    key=p.get('ino') or 'd%d'%p['n']
    if not p.get('ino'):
        rec=device(p); json.dump(rec,open(f'data/{key}.json','w'),ensure_ascii=False)
    else:
        rec=json.load(open(f'data/{key}.json'))
        if not rec['retail']: rec['retail']=rec['price']; json.dump(rec,open(f'data/{key}.json','w'),ensure_ascii=False)
    op=OP.get(key,{}); o1=op.get('1') or {}
    unit=o1.get('unit') or rec['price']; retail=o1.get('retail') or rec['retail']
    if o1.get('unit') and o1['unit']!=rec['price']: notes.append(f"{key} {rec['name']}: 주문페이지 단가 {o1['unit']} != 상세 {rec['price']}")
    if o1.get('retail') and rec['retail'] and o1['retail']!=rec['retail']: notes.append(f"{key} {rec['name']}: 주문페이지 소비자가 {o1['retail']} != 상세 {rec['retail']}")
    t=[unit,unit*2,unit*3]; src=['1' if o1.get('pay') else '-','x','x']
    for q in ('2','3'):
        oq=op.get(q) or {}
        if oq.get('pay') and oq.get('qty')==int(q): 
            t[int(q)-1]=oq['pay']; src[int(q)-1]=q
            if oq['pay']!=unit*int(q): notes.append(f"{key} {rec['name']}: {q}개 결제금액 {oq['pay']} (단가x{q}={unit*int(q)})")
        elif oq: notes.append(f"{key} {rec['name']}: {q}개 링크오더 확인 실패 {oq}")
    if o1.get('pay'): t[0]=o1['pay']
    prices[key]=dict(retail=max(retail,unit),t=t)
    idx.append(dict(id=key,ino=p.get('ino') or '',name=rec['name'],cat=p['cat'],n=p['n'],src=''.join(src)))
today=datetime.date.today().isoformat()
prices['_asof']=today
json.dump(dict(asof=today,products=[{k:v for k,v in x.items() if k!='src'} for x in idx]),open('data/index.json','w'),ensure_ascii=False)
json.dump(prices,open('data/prices.json','w'),ensure_ascii=False,indent=0)
print(len(idx),'products;', sum(1 for x in idx if x['src'][0]=='1'),'q1 verified;',sum(1 for x in idx if x['src']=='123'),'all 3 verified')
print('\n'.join(notes))
