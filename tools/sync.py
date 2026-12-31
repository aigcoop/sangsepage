import json,os,re,datetime,shutil
import conv
R='/home/claude/sangsepage/data/'
ys=json.load(open('ys_data.json')); op=json.load(open('order_prices2.json')); ren=json.load(open('renum.json'))
S=[p for p in ys if p['cat']!='pack' and not p.get('isset')]
DEAD={'5554','5553','5552'}
old=json.load(open(R+'index.json'))['products']; oldids={p['id'] for p in old}
idx=[];prices={};notes=[]
for p in S:
    key=p.get('ino') or 'd%d'%p['n']
    if key in DEAD: notes.append(f'제외 {key} {p["name"]}'); continue
    new=ren.get(key)
    o1=((op.get(key,{}).get('1') or {}).get('items') or [None])[0]
    if key.startswith('d'):
        rec=json.load(open(R+key+'.json')); rec['ino']=new or ''
        if o1: rec['retail']=o1['retail'] or rec['retail']; rec['price']=o1['unit']
    elif new or key not in oldids:
        rec,r=conv.convert(new or key,p); rec['id']=key; rec['ino']=new or key
        if len(r['tabs'])!=r['nbox'] or not rec['img']: notes.append(f'확인 {key} tabs {r["tabs"]} {r["nbox"]} img {bool(rec["img"])}')
        notes.append(f'변환 {key}->{rec["ino"]} {rec["name"]} {rec["retail"]}/{rec["price"]} img{r["nimg"]} {r["log"]}')
    else:
        rec=json.load(open(R+key+'.json'))
    if o1:
        if o1['unit']!=rec['price']: notes.append(f'가격변경 {key} {rec["name"]}: {rec["price"]} -> {o1["unit"]}'); rec['price']=o1['unit']
        if o1['retail'] and o1['retail']!=rec['retail']: notes.append(f'소비자가변경 {key}: {rec["retail"]} -> {o1["retail"]}'); rec['retail']=o1['retail']
    else: notes.append(f'1개 링크 못 읽음 {key} {rec["name"]}')
    if not rec.get('retail'): rec['retail']=rec['price']
    if new: rec['alias']=[key] if not key.startswith('d') else []
    json.dump(rec,open(R+key+'.json','w'),ensure_ascii=False)
    u=rec['price']; prices[key]=dict(retail=max(rec['retail'],u),t=[u,u*2,u*3])
    e=dict(id=key,ino=rec['ino'],name=rec['name'],cat=p['cat'],n=p['n'])
    if rec.get('alias'): e['alias']=rec['alias']
    idx.append(e)
today='2027-01-01'
prices['_asof']=today
json.dump(dict(asof=today,products=idx),open(R+'index.json','w'),ensure_ascii=False)
json.dump(prices,open(R+'prices.json','w'),ensure_ascii=False,indent=0)
print(len(idx)); print('\n'.join(notes))
