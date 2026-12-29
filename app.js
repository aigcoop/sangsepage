/* 지쿱 링크오더 상세페이지 만들기 - 화면 동작 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var LINK_IDS = ['q1', 'q2', 'q3'];
  var CATS = { health: '건강식품', telo: '텔로메라', beauty: '케어셀라 뷰티', biok: '바이오케이', elixir: '디엘릭서', hair: '하라힐즈', living: '생활용품', device: '기기' };
  var catalog = [], byIno = {}, byId = {}, cache = {}, prices = {};
  var current = null, lastCode = '', mode = 'empty', toastTimer = null, buildSeq = 0;

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function val(id) { return ($(id).value || '').trim(); }
  function isUrl(v) { return /^https?:\/\/\S+/i.test(v); }
  function isOrder(v) { return isUrl(v) && /nonMemberOrder/i.test(v); }
  function itemNo(v) { var m = /(?:sns_item_no|itemNo|item_no|seq_pd)=(\d+)/i.exec(v || ''); return m ? m[1] : ''; }
  function num(id) { var n = parseInt(val(id).replace(/[^\d]/g, ''), 10); return n > 0 ? n : 0; }

  function setField(id, state, text, hint) {
    var f = $('f-' + id); f.classList.remove('ok', 'bad'); if (state) f.classList.add(state);
    $('s-' + id).textContent = text;
    var h = $('h-' + id);
    if (id === 'productUrl') { h.innerHTML = hint; h.className = 'hint' + (state === 'bad' ? ' warn' : ''); }
    else { h.textContent = hint || ''; h.hidden = !hint; }
  }

  function promptText(v) {
    return '아래 지쿱 쇼핑몰 제품 상세페이지와 비회원 주문 링크를 확인해서, 원본과 시각적으로 동일한 반응형 단독 HTML 파일(index.html)을 미리보기(Canvas)로 만들어 줘. 블로그스팟에 한번에 코드를 붙여넣기할수 있도록 버튼도 만들어줘\n\n' +
      '[입력 정보]\n1. 지쿱 쇼핑몰 제품 주소: ' + (v.productUrl || '[지쿱 쇼핑몰 제품 주소]') + '\n2. 수량별 비회원 주문 링크(링크오더):\n' +
      '- 수량 1개: ' + (v.q1 || '[수량 1개 링크오더 URL]') + (v.q2 ? '\n- 수량 2개: ' + v.q2 : '') + (v.q3 ? '\n- 수량 3개: ' + v.q3 : '') + '\n\n' +
      '[가격·링크·버튼 요구사항]\n- 위에 적은 비회원 주문 링크를 모두 직접 열어 수량별 소비자가, 회원가(또는 링크오더 할인가), 배송비, 최종 결제금액을 정확히 확인해 반영해 줘.\n- 위에 링크가 있는 수량만 선택 버튼으로 만들고(링크가 1개뿐이면 수량 선택 없이), 수량을 선택하면 총 결제금액이 실시간으로 바뀌고, \'구매하기\' 버튼(모바일 하단 고정 바 포함) 클릭 시 해당 수량의 비회원 주문 링크가 새 창으로 열리게 연결해 줘.\n- \'교육자료 다운로드\' 버튼은 완전히 제거해 줘.\n\n' +
      '[원본 일치·탭 구성 요구사항]\n- 상세페이지 상단·본문의 이미지, 조각 이미지 간격, 원형 요소·배지 안의 글씨, 이미지 위 텍스트 위치를 임의로 재작성해서 어긋나게 만들지 마. 원본 페이지의 실제 HTML, CSS, 미디어 쿼리, 웹폰트를 그대로 추출해 100% 동일하게 구현해 줘. 만약 코드만으로 동일한 형태가 나오지 않는 복합 섹션이 있다면 실제 화면을 고해상도로 캡처한 이미지로 그대로 넣어 줘.\n- 하단 탭(제품상세 / F.A.Q / 정보고시 / 배송/교환/반품 등 실제 사이트 탭 구성 그대로)의 디자인, 색상, 밑줄 강조, 내부 텍스트·표 내용까지 원본과 똑같이 작동하도록 구현해 줘.\n\n' +
      '[모바일 최적화]\n- 모바일 화면에서 가로 스크롤 없이 1단 풀폭으로 조각 이미지가 매끄럽게 이어지게 하고, 하단에 고정 \'구매하기\' 바를 배치해 줘.\n- 한글 가독성을 위해 word-break: keep-all, overflow-wrap: break-word, 자간(-0.02em), 줄간격(1.5~1.7)을 적용해 줘.\n\n' +
      '[최종 확인]\n- 모든 이미지 URL 정상 로드 여부, 가격·링크 정확성, 탭 전환 동작을 점검한 뒤 단독 index.html 미리보기로 보여 줘.';
  }

  function loadProduct(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    return fetch('data/' + id + '.json').then(function (r) { if (!r.ok) throw new Error('load'); return r.json(); })
      .then(function (p) { cache[id] = p; return p; });
  }

  function showPreview(code) {
    var doc = '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:0 16px;background:#fff}</style></head><body>' + code + '</body></html>';
    $('empty').hidden = true; $('frame').hidden = false; $('frame').srcdoc = doc;
  }
  function clearPreview() { $('frame').hidden = true; $('frame').removeAttribute('srcdoc'); $('empty').hidden = false; }

  function render() {
    var v = { productUrl: val('productUrl'), q1: val('q1'), q2: val('q2'), q3: val('q3') };
    var filled = 0, bad = 0, unknown = false;

    /* 1번: 제품 */
    var ino = itemNo(v.productUrl), sel = $('productSel').value;
    var prod = null;
    if (v.productUrl) {
      if (!isUrl(v.productUrl)) { setField('productUrl', 'bad', '! 주소 확인', 'http:// 또는 https://로 시작하는 주소를 넣어 주세요.'); bad++; }
      else if (ino && byIno[ino]) { prod = byIno[ino]; if ($('productSel').value !== prod.id) $('productSel').value = prod.id; setField('productUrl', 'ok', '✓ 제품 찾음', '<b>' + prod.name + '</b> 상세페이지가 준비돼 있어요.'); filled++; }
      else if (!ino && sel && byId[sel]) { prod = byId[sel]; setField('productUrl', 'ok', '✓ 제품 선택됨', '<b>' + prod.name + '</b> 상세페이지로 만들어요.'); filled++; }
      else { unknown = true; $('productSel').value = ''; setField('productUrl', 'ok', '✓ 입력됨', '이 제품은 아직 저장된 상세페이지가 없어요. AI에 붙여넣을 프롬프트로 대신 만들어 드려요.'); filled++; }
    } else if (sel && byId[sel]) { prod = byId[sel]; setField('productUrl', 'ok', '✓ 제품 선택됨', '<b>' + prod.name + '</b> 상세페이지로 만들어요.'); filled++; }
    else setField('productUrl', '', '필수', '지쿱 쇼핑몰 제품 페이지의 공유 주소를 넣으면 제품을 자동으로 찾아요.');

    /* 2~4번: 링크오더 */
    LINK_IDS.forEach(function (id) {
      var x = v[id];
      if (!x) setField(id, '', id === 'q1' ? '필수' : '선택', '');
      else if (!isUrl(x)) { setField(id, 'bad', '! 주소 확인', 'http:// 또는 https://로 시작하는 주소를 넣어 주세요.'); bad++; }
      else if (!isOrder(x)) { setField(id, 'bad', '! 링크오더 확인', '링크오더 주소가 아닌 것 같아요. 주소 안에 nonMemberOrder가 들어 있어야 해요.'); bad++; }
      else { setField(id, 'ok', '✓ 입력됨', ''); if (id === 'q1') filled++; }
    });
    var dup = (v.q1 && (v.q1 === v.q2 || v.q1 === v.q3)) || (v.q2 && v.q2 === v.q3);

    var ready = filled === 2 && bad === 0;
    var pill = $('pill');
    pill.className = 'pill' + (ready ? ' ready' : bad ? ' warn' : '');
    pill.textContent = ready ? '준비 완료!' : bad ? '필수 ' + filled + '/2 · 주소 확인' : '필수 ' + filled + '/2 입력됨';
    $('outCard').classList.toggle('is-ready', ready);

    var banner = $('banner'); banner.classList.remove('show'); banner.textContent = '';
    if (dup) { banner.textContent = '링크오더 주소 중에 똑같은 것이 있어요. 수량마다 링크오더가 서로 달라야 해요.'; banner.classList.add('show'); }

    /* 가격 칸 */
    var ov = { retail: num('retail'), t1: num('t1'), t2: num('t2'), t3: num('t3') };
    var hasOv = ov.retail || ov.t1 || ov.t2 || ov.t3;
    $('priceSum').textContent = hasOv ? '직접 입력' : '자동';

    if (unknown) {
      mode = 'prompt'; current = null;
      $('previewWrap').hidden = true; $('promptWrap').hidden = false;
      $('outTitle').textContent = '프롬프트 복사하기'; $('outSub').textContent = '저장 안 된 제품이라 AI용 프롬프트로 만들어요.';
      lastCode = promptText(v); $('promptBox').textContent = lastCode;
      $('chars').textContent = lastCode.length.toLocaleString('ko-KR') + '자';
      $('copyBtn').textContent = 'AI용 프롬프트 한 번에 복사'; $('copyBtn').disabled = !ready;
      $('readyMsg').textContent = ready ? '✓ 준비 끝! 복사해서 AI 채팅창에 붙여넣으세요.' : '남은 주소를 넣어 주세요.';
      return;
    }
    $('previewWrap').hidden = false; $('promptWrap').hidden = true;
    $('outTitle').textContent = '코드 복사하기'; $('copyBtn').textContent = '블로그스팟용 코드 한 번에 복사';
    $('outSub').textContent = prod ? prod.name : '제품과 1개 링크오더만 들어가면 바로 준비돼요.';

    if (!ready || !prod) {
      mode = 'empty'; lastCode = ''; $('copyBtn').disabled = true; $('chars').textContent = '0자'; clearPreview();
      $('readyMsg').textContent = bad ? '주소를 한 번 확인해 주세요.' : !prod ? '제품을 먼저 정해 주세요.' : '1개 링크오더를 넣어 주세요.';
      return;
    }
    var seq = ++buildSeq;
    $('readyMsg').textContent = '상세페이지를 불러오는 중이에요...';
    loadProduct(prod.id).then(function (p) {
      if (seq !== buildSeq) return;
      var pr = prices[p.id] || {};
      var base = { id: p.id, name: p.name, en: p.en, desc: p.desc, img: p.img, css: p.css, html: p.html,
        retail: pr.retail || p.retail, price: p.price, t: pr.t || null, s: pr.s || null };
      var opt = { links: { 1: v.q1, 2: v.q2 || '', 3: v.q3 || '' } };
      var qn = [v.q1, v.q2, v.q3].filter(Boolean).length;
      if (hasOv) {
        var auto = GCGen.totals(base, {});
        opt.retail = ov.retail || base.retail;
        var u = ov.t1 || auto[0];
        opt.t = [u, ov.t2 || (ov.t1 ? u * 2 : auto[1]), ov.t3 || (ov.t1 ? u * 3 : auto[2])];
        opt.live = false;
      }
      var t = GCGen.totals(base, opt);
      $('retail').placeholder = '자동 (' + GCGen.won(base.retail) + ')';
      $('t1').placeholder = '자동 (' + GCGen.won(GCGen.totals(base, {})[0]) + ')';
      $('t2').placeholder = '자동 (' + GCGen.won(GCGen.totals(base, {})[1]) + ')';
      $('t3').placeholder = '자동 (' + GCGen.won(GCGen.totals(base, {})[2]) + ')';
      lastCode = GCGen.build(base, opt); mode = 'code'; current = p;
      $('chars').textContent = lastCode.length.toLocaleString('ko-KR') + '자';
      $('copyBtn').disabled = false;
      $('readyMsg').textContent = '✓ 준비 끝! ' + (qn > 1 ? '수량 버튼 ' + qn + '가지로' : '수량 선택 없이 1개 구매로') + ' 만들어요. (1개 ' + GCGen.won(t[0]) + ')';
      showPreview(lastCode);
    }).catch(function () {
      if (seq !== buildSeq) return;
      mode = 'empty'; lastCode = ''; $('copyBtn').disabled = true; clearPreview();
      $('readyMsg').textContent = '상세페이지를 불러오지 못했어요. 새로고침한 뒤 다시 해 주세요.';
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-9999px'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta); return ok;
  }
  function copied(ok) {
    var b = $('copyBtn');
    if (!ok) { toast('자동 복사가 막혔어요. 크롬에서 열어 다시 눌러 주세요.'); return; }
    var label = b.textContent; b.classList.add('done'); b.textContent = '복사 완료!';
    toast(mode === 'prompt' ? '프롬프트를 복사했어요. AI 채팅창에 붙여넣으세요.' : "코드를 복사했어요. 블로거 'HTML 보기'에 붙여넣으세요.");
    setTimeout(function () { b.classList.remove('done'); b.textContent = label; }, 2300);
  }
  function handleCopy() {
    if (!lastCode) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastCode).then(function () { copied(true); }, function () { copied(fallbackCopy(lastCode)); });
    } else copied(fallbackCopy(lastCode));
  }

  function nextEmpty() {
    var order = ['q1', 'q2', 'q3'];
    if (!val('productUrl') && !$('productSel').value) { $('productUrl').focus(); return true; }
    if (!val('q1')) { $('q1').focus(); return true; }
    for (var i = 1; i < order.length; i++) if (!val(order[i])) { $(order[i]).focus(); return false; }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    return false;
  }
  function handlePaste(e, id) {
    var cd = e.clipboardData || window.clipboardData; if (!cd) return;
    var text = (cd.getData('text') || '').trim(); if (!text) return;
    var urls = text.match(/https?:\/\/[^\s<>"']+/gi) || [];
    e.preventDefault();
    if (urls.length <= 1) {
      $(id).value = urls.length ? urls[0] : text; render();
      toast(nextEmpty() ? '붙여넣었어요! 다음 칸에 이어서 붙여넣어 주세요.' : '붙여넣었어요! 2개·3개 링크오더는 있을 때만 넣으세요.');
      return;
    }
    var orders = [];
    urls.forEach(function (u) { if (/nonMemberOrder/i.test(u)) orders.push(u); else $('productUrl').value = u; });
    orders.slice(0, 3).forEach(function (u, i) { $(LINK_IDS[i]).value = u; });
    render();
    toast(nextEmpty() ? '주소 ' + urls.length + '개를 나눠 담았어요. 남은 필수 칸을 채워 주세요.' : '주소 ' + urls.length + '개를 나눠 담았어요!');
  }

  ['productUrl', 'q1', 'q2', 'q3'].forEach(function (id) {
    $(id).addEventListener('input', render);
    $(id).addEventListener('paste', function (e) { handlePaste(e, id); });
    $(id).addEventListener('focus', function () { try { $(id).select(); } catch (e) {} });
  });
  ['retail', 't1', 't2', 't3'].forEach(function (id) { $(id).addEventListener('input', render); });
  $('productSel').addEventListener('change', function () {
    var p = byId[$('productSel').value];
    var n = itemNo(val('productUrl'));
    if (p && n && !(byIno[n] && byIno[n].id === p.id)) $('productUrl').value = '';
    render();
  });
  $('copyBtn').addEventListener('click', handleCopy);
  $('resetBtn').addEventListener('click', function () {
    ['productUrl', 'q1', 'q2', 'q3', 'retail', 't1', 't2', 't3'].forEach(function (id) { $(id).value = ''; });
    $('productSel').value = ''; $('priceBox').open = false; render(); toast('입력 내용을 초기화했어요.'); $('productUrl').focus();
  });

  Promise.all([
    fetch('data/index.json').then(function (r) { return r.json(); }),
    fetch('data/prices.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
  ]).then(function (res) {
    catalog = res[0].products || []; prices = res[1] || {};
    if (res[0].asof) $('asof').textContent = '· 상세페이지 ' + catalog.length + '종 · 가격 기준일 ' + (prices._asof || res[0].asof);
    var groups = {};
    catalog.forEach(function (p) { byId[p.id] = p; if (p.ino) byIno[p.ino] = p; (groups[p.cat] = groups[p.cat] || []).push(p); });
    Object.keys(CATS).forEach(function (c) {
      if (!groups[c]) return;
      var og = document.createElement('optgroup'); og.label = CATS[c];
      groups[c].forEach(function (p) { var o = document.createElement('option'); o.value = p.id; o.textContent = p.name; og.appendChild(o); });
      $('productSel').appendChild(og);
    });
    render();
  }).catch(function () { render(); toast('제품 목록을 불러오지 못했어요. 새로고침해 주세요.'); });
  render();
})();
