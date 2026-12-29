import json,re,os,sys,html as H
from urllib.parse import urljoin
from bs4 import BeautifulSoup, Comment
SC='#gcp .gc-mo'
def scoped(cssd, scope=SC):
    sheet=None; out=[]; seen=set()
    for r in cssd['out']:
        if 'sheet' in r: sheet=r['sheet']; continue
        sels=[]
        for s in r['sel']:
            if s.startswith('::'): continue
            s2=re.sub(r'^(html|body)\b','',s).strip()
            sels.append(scope+(' '+s2 if s2 else ''))
        if not sels or not r['css']: continue
        base=sheet if sheet and sheet.startswith('http') else 'https://vcshop.gcoop.com/kr/'
        css=re.sub(r'url\((["\']?)(?!data:)([^)"\']+)\1\)', lambda m:'url("%s")'%urljoin(base,m.group(2)).replace('http://','https://'), r['css'])
        rule=', '.join(sels)+'{'+css+'}'
        for w in reversed(r['wrap']): rule=w+'{'+rule+'}'
        out.append(rule)
    return '\n'.join(out)
def frag(path, log):
    sp=BeautifulSoup(open(path).read(),'lxml'); v=sp.select_one('.view-detail-box')
    for t in v.find_all(['script','style','noscript']): t.decompose()
    for c in v.find_all(string=lambda x:isinstance(x,Comment)): c.extract()
    for im in v.find_all('img'):
        if 'icon_edu_materials' in im.get('src',''):
            p=im.find_parent('a'); box=(p or im).parent
            (box if box.name=='div' and len(box.find_all('img'))==1 and box.get('class') is None else (p or im)).decompose(); log.append('edu')
    for a in v.select('a.btn-expand'):
        p=a.parent; a.decompose()
        if p.name=='div' and not p.get_text(strip=True) and not p.find('img'): p.decompose()
    for f in v.find_all('iframe'):
        src=f.get('src','')
        if 'youtube' in src or 'youtu.be' in src:
            f['src']=urljoin('https://vcshop.gcoop.com/',src).replace('http://','https://'); f['loading']='lazy'; log.append('yt')
        else:
            box=f.find_parent('div')
            if box and 'pdt_video_box' in (box.get('class') or []):
                up=box.find_parent('div'); box= up if up and not up.get('class') and len(up.find_all(True))<=4 else box
            (box or f).decompose(); log.append('vid-removed:'+src[:40])
    for a in v.find_all('a'):
        h=a.get('href','')
        if h.lower().startswith('tel:'): continue
        if a.get('href') is not None: del a['href']; log.append('href-removed') if 'vcshop' in h or h.startswith('/') else None
    for im in v.find_all('img'):
        s=im.get('src') or im.get('data-src') or ''
        if not s: im.decompose(); continue
        im['src']=urljoin('https://vcshop.gcoop.com/kr/',s).replace('http://','https://'); im['loading']='lazy'
    for t in v.find_all(True):
        for k in list(t.attrs):
            if k.startswith('on') or k=='xxtarget': del t[k]
    for b in v.select('.tab-view-btn'): b['type']='button'
    btns=v.select('.tab-view-btn'); boxes=v.select('.tab-view-box')
    for bt,bx in list(zip(btns,boxes))[1:]:
        if not bx.get_text(strip=True) and not bx.find(['img','iframe']):
            log.append('empty-tab:'+bt.get_text(strip=True)); bt.decompose(); bx.decompose()
    btns=v.select('.tab-view-btn'); boxes=v.select('.tab-view-box')
    for i,(b) in enumerate(btns): b['class']=['tab-view-btn']+(['on'] if i==0 else [])
    for i,b in enumerate(boxes):
        c=[x for x in b.get('class',[]) if x!='on']; b['class']=c+(['on'] if i==0 else [])
    return str(v), [b.get_text(strip=True) for b in btns], len(boxes), len(v.find_all('img'))
def num(s): return int(re.sub(r'[^\d]','',s.split('.')[0])) if s else None
YSDIR='/home/claude/aigcoop/gcoop_young_shop/details/'
YS_BODY={'5552':'5553'}   # ino: 스타일을 빌려 올 형제 제품
def ys_imgs(ino):
    p=YSDIR+f'{ino}.html'
    return len(re.findall('<img',open(p).read())) if os.path.exists(p) else None
def convert(ino, ys):
    d=json.load(open(f'live/{ino}.json')); top=d['top']; log=[]
    src=f'live/{ino}.html'
    if ino in YS_BODY:
        sp=BeautifulSoup(open(src).read(),'lxml'); box=sp.select_one('.view-detail-box .tab-view-box')
        yb=BeautifulSoup(open(YSDIR+f'{ino}.html').read(),'lxml').select_one('.view-detail-box .tab-view-box')
        for t in yb.find_all('style'): t.decompose()
        box.clear()
        for c in list(yb.contents): box.append(c)
        src=f'live/{ino}.ys.html'; open(src,'w').write(str(sp)); d['css']=json.load(open(f'live/{YS_BODY[ino]}.json'))['css']; log.append('body-from-youngshop')
    html,tabs,nbox,nimg=frag(src,log)
    intro=re.sub(r'\s*<br\s*/?>\s*','\n',top['intro'] or ''); intro=H.unescape(re.sub(r'<[^>]+>','',intro)).strip()
    rec=dict(id=str(ino),ino=str(ino),name=top['name'],en=top['en'] or '',desc=intro,img=(top['imgs'] or [''])[0].replace('http://','https://'),
        retail=num(top['retail']),price=num(top['amt']),cat=ys['cat'],tabs=tabs,css=scoped(d['css']),html=html)
    return rec,dict(tabs=tabs,nbox=nbox,nimg=nimg,ysimg=ys_imgs(ino),log=log,ys_price=num(ys['price']),ys_member=ys['member'],ys_name=ys['name'])
if __name__=='__main__':
    D=json.load(open('ys_data.json')); S={p['ino']:p for p in D if p.get('ino')}
    os.makedirs('data',exist_ok=True); rep={}
    for f in sorted(os.listdir('live')):
        if not f.endswith('.json'): continue
        ino=f[:-5]; rec,r=convert(ino,S[ino]); rep[ino]=r
        json.dump(rec,open(f'data/{ino}.json','w'),ensure_ascii=False)
        flag=[]
        if rec['retail']!=r['ys_price']: flag.append(f"RETAIL {rec['retail']} vs ys {r['ys_price']}")
        if rec['price']!=r['ys_member']: flag.append(f"PRICE {rec['price']} vs ys {r['ys_member']}")
        if len(r['tabs'])!=r['nbox']: flag.append(f"TABS {len(r['tabs'])}!={r['nbox']}")
        if not rec['img']: flag.append('NOIMG')
        if r['ysimg'] and r['nimg']<0.6*r['ysimg']: flag.append(f"FEWER IMGS {r['nimg']} vs ys {r['ysimg']}")
        if rec['name']!=r['ys_name']: pass
        if flag or any(('empty' in l or 'body' in l) for l in r['log']): print(ino,rec['name'],'|',rec['retail'],rec['price'],'|',''.join(t[0] for t in r['tabs']),r['nimg'],'img',len(rec['css'])//1000,'k css',len(rec['html'])//1000,'k html',r['log'],flag)
    json.dump(rep,open('conv_report.json','w'),ensure_ascii=False)
