/* 지쿱 링크오더 상세페이지 코드 생성기 - 블로그스팟용 코드 조립 */
(function (global) {
  'use strict';

  var SITE = 'https://aigcoop.github.io/sangsepage/';

  var TOPCSS = [
    '#gcp,#gcp *{box-sizing:border-box}',
    '#gcp{font-family:"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#222;background:#fff;line-height:1.6;letter-spacing:-0.02em;word-break:keep-all;overflow-wrap:break-word;-webkit-text-size-adjust:100%;text-align:left;margin:0 auto;padding:0 0 84px;max-width:100%;overflow-x:clip}',
    '#gcp img{max-width:100%;height:auto;border:0;padding:0;box-shadow:none;background:none}',
    '#gcp a{text-decoration:none}',
    '#gcp button{font-family:inherit;letter-spacing:inherit}',
    '#gcp .gct{max-width:1060px;margin:0 auto;padding:16px 0 8px}',
    '#gcp .gct-img{background:#efefef;border-radius:4px;overflow:hidden;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}',
    '#gcp .gct-img img{width:100%;height:100%;object-fit:contain;display:block}',
    '#gcp .gct-info{padding-top:18px}',
    '#gcp .gct-name{font-size:clamp(22px,4.6vw,32px);font-weight:500;line-height:1.3;color:#000;margin:0;padding:0}',
    '#gcp .gct-en{font-size:clamp(13px,2.6vw,17px);color:#666;margin:2px 0 0;line-height:1.5}',
    '#gcp .gct-desc{font-size:clamp(14px,2.8vw,16px);color:#444;margin:12px 0 0;line-height:1.5}',
    '#gcp .gct-list{list-style:none;margin:20px 0 0;padding:0;border-top:3px solid #666}',
    '#gcp .gct-list li{display:flex;align-items:center;gap:12px;margin:0;padding:12px 0;border-bottom:1px solid #e3e3e3;font-size:clamp(14px,2.8vw,16px);list-style:none}',
    '#gcp .gct-list .k{flex:0 0 96px;color:#666}',
    '#gcp .gct-list .v{flex:1;min-width:0;font-weight:700;color:#444}',
    '#gcp .gct-list .v.retail{color:#999;font-weight:500;text-decoration:line-through}',
    '#gcp .gct-list .v.sale{color:#0a9e9a;font-size:clamp(18px,3.8vw,22px)}',
    '#gcp .gct-list .v small{font-weight:400;font-size:12.5px;color:#888;text-decoration:none;display:inline-block}',
    '#gcp .gct-disc{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:#e8f8f7;color:#067d7a;font-size:12.5px;font-weight:700;vertical-align:middle}',
    '#gcp .gct-qty{display:flex;gap:8px}',
    '#gcp .gct-qty button{flex:1;min-width:0;height:44px;border:1.5px solid #cfd8d8;background:#fff;border-radius:8px;font-size:15px;font-weight:700;color:#444;cursor:pointer;transition:all .15s;margin:0;padding:0}',
    '#gcp .gct-qty button.on{border-color:#0abab5;background:#0abab5;color:#fff}',
    '#gcp .gct-total{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:18px 0 0;padding:16px 16px;background:#f4fbfb;border:1px solid #bceae8;border-radius:10px}',
    '#gcp .gct-total .lab{font-size:15px;font-weight:700;color:#333}',
    '#gcp .gct-total .sum{font-size:clamp(24px,5.4vw,30px);font-weight:800;color:#079692;line-height:1.2;font-variant-numeric:tabular-nums}',
    '#gcp .gct-total .save{flex-basis:100%;text-align:right;font-size:13px;color:#777}',
    '#gcp .gct-buy{display:flex;align-items:center;justify-content:center;width:100%;height:56px;margin:14px 0 0;border-radius:10px;background:#0abab5;color:#fff !important;font-size:18px;font-weight:800;box-shadow:0 8px 20px rgba(10,186,181,.24)}',
    '#gcp .gct-buy:hover{background:#079692}',
    '#gcp .gct-note{margin:12px 0 0;padding:0;font-size:13px;color:#777;line-height:1.6}',
    '#gcp .gct-note b{color:#067d7a}',
    '#gcp .gcbar{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #dce6e6;box-shadow:0 -6px 18px rgba(0,0,0,.08)}',
    '#gcp .gcbar .t{flex:1;min-width:0;line-height:1.25}',
    '#gcp .gcbar .t span{display:block;font-size:12px;color:#777}',
    '#gcp .gcbar .t strong{display:block;font-size:19px;font-weight:800;color:#079692;font-variant-numeric:tabular-nums}',
    '#gcp .gcbar a{flex:0 0 46%;display:flex;align-items:center;justify-content:center;height:50px;border-radius:10px;background:#0abab5;color:#fff !important;font-size:17px;font-weight:800}',
    '#gcp .gcd{max-width:720px;margin:0 auto}',
    '#gcp .gc-mo{font-size:14.4px;line-height:1.56;color:#444;letter-spacing:normal;word-break:normal;text-align:start}',
    '#gcp .gc-mo img{max-width:none;height:auto}',
    '#gcp .gc-mo iframe{max-width:100%}',
    '#gcp .gcfoot{max-width:720px;margin:8px auto 0;padding:14px 0 0;border-top:1px solid #eee;font-size:12px;color:#999;text-align:center;line-height:1.6}',
    '@media (min-width:768px){#gcp{padding-bottom:40px}#gcp .gct{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:48px;align-items:start;padding:36px 0 12px}#gcp .gct-info{padding-top:6px}#gcp .gcbar{display:none}}'
  ].join('\n');

  var TAILCSS = [
    '#gcp .gc-mo .tab-view-btn{color:#666;background:transparent;border-top:0;border-left:0;border-right:0;border-radius:0;font-family:inherit;margin:0}',
    '#gcp .gc-mo .tab-view-btn.on{color:rgb(10,186,181)}',
    '#gcp .gc-mo .tab-detail-box:first-child{position:sticky;top:0;z-index:10;background:#fff}'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function won(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
  }
  function shipOf(total) {
    return total >= 50000 ? 0 : 2500;
  }

  /* 블로그 글 안에서 실행되는 스크립트. 블로그스팟이 일부 기호를 바꿔 버리므로
     부등호, 앰퍼샌드, 가운뎃점 같은 기호를 쓰지 않고 작성한다. */
  function pageScript(cfg) {
    return [
      '(function(){',
      "var root=document.getElementById('gcp');if(!root||root.getAttribute('data-ready'))return;root.setAttribute('data-ready','1');",
      'var C=' + JSON.stringify(cfg).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026') + ';',
      'var RETAIL=C.retail,T=C.t,LINKS=C.links,Q=1;',
      "function won(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,',')+'\\uc6d0';}",
      'function each(sel,fn){Array.prototype.forEach.call(root.querySelectorAll(sel),fn);}',
      'function pos(n){return Math.sign(n)===1;}',
      'function ship(q){return pos(50000-T[q])?2500:0;}',
      'function setQty(q){Q=q;var t=T[q],s=ship(q),d=RETAIL*q-t;',
      "each('.gct-qty button',function(b){b.className=(+b.getAttribute('data-q')===q)?'on':'';});",
      "each('[data-gc=\"retail\"]',function(e){e.textContent=won(RETAIL);});",
      "each('[data-gc=\"price\"]',function(e){e.textContent=won(T[1]);});",
      "each('[data-gc=\"retailrow\"]',function(e){e.style.display=pos(RETAIL-T[1])?'':'none';});",
      "each('[data-gc=\"disc\"]',function(e){var p=Math.floor(d*100/(RETAIL*q));e.textContent=(t===T[1]*q?'':q+'\\uac1c \\uad6c\\ub9e4 \\uc2dc ')+p+'% \\ud560\\uc778';e.style.display=pos(p)?'':'none';});",
      "each('[data-gc=\"sum\"]',function(e){e.textContent=won(t+s);});",
      "each('[data-gc=\"ship\"]',function(e){e.textContent=s?won(s):'\\ubb34\\ub8cc';});",
      "each('[data-gc=\"save\"]',function(e){e.textContent=(pos(d)?('\\uc18c\\ube44\\uc790\\uac00 '+won(RETAIL*q)+' \\ub300\\ube44 '+won(d)+' \\uc808\\uc57d'):'')+(s?' (\\ubc30\\uc1a1\\ube44 '+won(s)+' \\ud3ec\\ud568)':'');});",
      "each('[data-gc=\"barq\"]',function(e){e.textContent='\\uc218\\ub7c9 '+q+'\\uac1c \\u00b7 '+(s?'\\ubc30\\uc1a1\\ube44 '+won(s)+' \\ud3ec\\ud568':'\\ubb34\\ub8cc\\ubc30\\uc1a1');});",
      "each('[data-gc=\"buy\"]',function(a){a.setAttribute('href',LINKS[q]);});",
      '}',
      "each('.gct-qty button',function(b){b.addEventListener('click',function(){setQty(+b.getAttribute('data-q'));});});",
      'setQty(1);',
      "each('.gc-mo img',function(i){i.addEventListener('error',function(){i.style.visibility='hidden';});});",
      'function setTab(i){',
      "Array.prototype.forEach.call(root.querySelectorAll('.gc-mo .tab-view-btn'),function(b,k){b.classList.toggle('on',k===i);});",
      "Array.prototype.forEach.call(root.querySelectorAll('.gc-mo .tab-view-box'),function(b,k){b.classList.toggle('on',k===i);});",
      '}',
      "Array.prototype.forEach.call(root.querySelectorAll('.gc-mo .tab-view-btn'),function(b,k){b.addEventListener('click',function(){setTab(k);var d=root.querySelector('.gcd');var y=d.getBoundingClientRect().top;window.scrollBy(0,Math.min(0,y));});});",
      /* 최신 가격표가 있으면, 직접 정한 금액이 아닌 수량만 갱신한다. 못 읽으면 위의 금액을 그대로 쓴다. */
      "if(C.id!==''){try{fetch(C.site+'data/prices.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){var p=j?j[C.id]:null;if(!p){return;}if(!C.lr){if(pos(p.retail)){RETAIL=p.retail;}}var U=0;if(p.t){if(pos(p.t[0])){U=p.t[0];}}Object.keys(T).forEach(function(k){if(C.lock.indexOf(+k)!==-1){return;}var v=0;if(k==='5'){v=p.t5||U*5;}else if(p.t){v=p.t[+k-1];}if(pos(v)){T[k]=v;}});setQty(Q);}).catch(function(){});}catch(e){}}",
      '})();'
    ].join('\n');
  }

  var QS = [1, 2, 3, 5];

  /* 가격표 기준 금액: 수량별로 정해진 값이 없으면 1개 가격 x 수량 */
  function baseAmount(p, q) {
    var unit = (p.t && p.t[0]) || p.price;
    if (q === 5) return p.t5 || unit * 5;
    return (p.t && p.t[q - 1]) || unit * q;
  }

  /* p: 제품 자료(+가격표 retail, t, t5)
     o: {links:{1,2,3,5}, t:{수량:직접 정한 금액}, retail: 직접 정한 소비자가} */
  function build(p, o) {
    var fixed = o.t || {};
    var qs = QS.filter(function (q) { return !!o.links[q]; });
    var cfg = { id: String(p.id), site: SITE, retail: o.retail || p.retail, lr: o.retail ? 1 : 0, t: {}, lock: [], links: {} };
    qs.forEach(function (q) {
      cfg.links[String(q)] = o.links[q];
      if (fixed[q]) { cfg.t[String(q)] = fixed[q]; cfg.lock.push(q); }
      else cfg.t[String(q)] = (q !== 1 && fixed[1]) ? fixed[1] * q : baseAmount(p, q);
    });
    /* 1개 금액을 직접 정했는데 다른 수량은 비워 둔 경우: 1개 금액 x 수량으로 고정 */
    if (fixed[1]) qs.forEach(function (q) { if (cfg.lock.indexOf(q) === -1) cfg.lock.push(q); });
    var retail = cfg.retail, t1 = cfg.t['1'], s1 = shipOf(t1);
    var qtyRow = qs.length > 1
      ? '<li><span class="k">수량</span><span class="v"><span class="gct-qty">' + qs.map(function (q, i) {
          return '<button type="button" data-q="' + q + '"' + (i === 0 ? ' class="on"' : '') + '>' + q + '개</button>';
        }).join('') + '</span></span></li>'
      : '';
    var desc = esc(p.desc || '').replace(/\n/g, '<br>');
    var body = [
      '<div id="gcp">',
      '<div class="gct">',
      '<div class="gct-img"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '"></div>',
      '<div class="gct-info">',
      '<h2 class="gct-name">' + esc(p.name) + '</h2>',
      p.en ? '<p class="gct-en">' + esc(p.en) + '</p>' : '',
      desc ? '<p class="gct-desc">' + desc + '</p>' : '',
      '<ul class="gct-list">',
      '<li data-gc="retailrow"' + (retail > t1 ? '' : ' style="display:none"') + '><span class="k">소비자가</span><span class="v retail" data-gc="retail">' + won(retail) + '</span></li>',
      '<li><span class="k">링크오더가</span><span class="v sale"><span data-gc="price">' + won(t1) + '</span><span class="gct-disc" data-gc="disc"></span></span></li>',
      '<li><span class="k">배송비</span><span class="v"><span data-gc="ship">' + (s1 ? won(s1) : '무료') + '</span> <small>(50,000원 이상 구매 시 무료배송)</small></span></li>',
      qtyRow,
      '</ul>',
      '<div class="gct-total"><span class="lab">총 결제금액</span><span class="sum" data-gc="sum">' + won(t1 + s1) + '</span><span class="save" data-gc="save"></span></div>',
      '<a class="gct-buy" data-gc="buy" href="' + esc(o.links[1]) + '" target="_blank" rel="noopener">구매하기</a>',
      '<p class="gct-note"><b>회원가입 없이 회원가(링크오더가)로 구매</b>할 수 있어요. 구매하기를 누르면 선택한 수량의 지쿱 공식 주문 페이지가 새 창으로 열립니다. 주문 페이지에서는 수량을 바꿀 수 없으니 여기서 먼저 골라 주세요.</p>',
      '</div>',
      '</div>',
      '<div class="gcd"><div class="gc-mo">' + p.html + '</div></div>',
      '<div class="gcfoot">지쿱 파트너스 링크오더 안내 페이지입니다. 결제와 배송은 지쿱(GCOOP) 공식 주문 페이지에서 진행됩니다.</div>',
      '<div class="gcbar"><div class="t"><span data-gc="barq">수량 1개</span><strong data-gc="sum">' + won(t1 + s1) + '</strong></div><a data-gc="buy" href="' + esc(o.links[1]) + '" target="_blank" rel="noopener">구매하기</a></div>',
      '</div>'
    ].join('\n');
    return '<link href="https://fonts.googleapis.com/css?family=Noto+Sans+KR:400,500,700,800&display=swap" rel="stylesheet">\n' +
      '<style>' + TOPCSS + '\n' + p.css + '\n' + TAILCSS + '</style>\n' + body + '\n<script>' + pageScript(cfg) + '<\/script>';
  }

  global.GCGen = { build: build, won: won, baseAmount: baseAmount, QS: QS, SITE: SITE };
})(window);
