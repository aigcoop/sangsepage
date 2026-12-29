import sys, json
from playwright.sync_api import sync_playwright
URL='https://vcshop.gcoop.com/kr/display?itemNo=3189'
JS=r'''
() => {
  const root=document.querySelector('.view-detail-box');
  const out=[]; const skipped=[];
  const strip=s=>s.replace(/::?(before|after|hover|focus|active|visited|first-letter|first-line|placeholder|selection|focus-within|focus-visible|checked|disabled)\b(\([^)]*\))?/g,'');
  const test=sel=>{ try{ const t=strip(sel).trim()||'*'; for(const e of document.querySelectorAll(t)){ if(root===e||root.contains(e)) return true;} }catch(e){} return false; };
  const walk=(rules,wrap)=>{ for(const r of rules){
    if(r.type===1){ const sels=r.selectorText.split(/,(?![^(]*\))/).map(s=>s.trim()).filter(test); if(sels.length) out.push({wrap, sel:sels, css:r.style.cssText}); }
    else if(r.type===4){ walk(r.cssRules, wrap.concat(['@media '+r.conditionText])); }
    else if(r.type===12){ walk(r.cssRules, wrap.concat(['@supports '+r.conditionText])); }
  }};
  for(const ss of document.styleSheets){ let rules; try{rules=ss.cssRules}catch(e){skipped.push(ss.href); continue}
    const inRoot = ss.ownerNode && root.contains(ss.ownerNode);
    out.push({sheet: ss.href|| (inRoot?'INLINE-IN-DETAIL':'inline')});
    walk(rules,[]); }
  const cs=getComputedStyle(root.parentElement); const b=getComputedStyle(document.body);
  const chain=[]; for(let e=root;e;e=e.parentElement){ chain.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')); }
  return {out, skipped, chain, inh:{ff:cs.fontFamily, fs:cs.fontSize, lh:cs.lineHeight, color:cs.color, ls:cs.letterSpacing, bg:b.backgroundColor, w:root.getBoundingClientRect().width}};
}'''
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome', proxy={'server':__import__('os').environ['HTTPS_PROXY']})
    for name,w,h,ua in [('pc',1280,900,None),('mo',390,844,'Mozilla/5.0 (Linux; Android 13; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36')]:
        ctx=b.new_context(viewport={'width':w,'height':h}, user_agent=ua, device_scale_factor=1, is_mobile=bool(ua))
        pg=ctx.new_page(); pg.goto(URL, wait_until='load', timeout=90000); pg.wait_for_timeout(4000)
        print(name, pg.url, pg.title())
        open(f'/tmp/gc/live_{name}.html','w').write(pg.content())
        pg.screenshot(path=f'orig_{name}_top.png')
        res=pg.evaluate(JS); json.dump(res,open(f'/tmp/gc/css_{name}.json','w'),ensure_ascii=False)
        print(res['skipped'], res['chain'], res['inh'], len(res['out']))
        el=pg.query_selector('.view-detail-box'); print(el.bounding_box())
        ctx.close()
    b.close()
